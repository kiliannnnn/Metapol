import 'dotenv/config';

const LEGIFRANCE_API_URL = process.env.LEGIFRANCE_API_URL || 'https://sandbox-api.piste.gouv.fr/dila/legifrance/lf-engine-app';
const LEGIFRANCE_OAUTH_URL = process.env.LEGIFRANCE_OAUTH_URL || 'https://oauth.piste.gouv.fr/api/oauth/token';

const SEARCH_URL = `${LEGIFRANCE_API_URL}/search`;
const CONSULT_URL = `${LEGIFRANCE_API_URL}/consult`;

interface OAuthToken {
  access_token: string;
  expires_in: number;
}

type SearchOperator = 'ET' | 'OU';

export interface SearchParams {
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
  natures?: string[];
  fond?: string;
}

export interface LegifranceItem {
  id: string;
  nor: string;
  nature: string;
  etat: string;
  date: string;
  datePublication: string;
  dateSignature: string;
  titles: Array<{
    title: string;
    cid: string;
    id: string;
  }>;
  text: string | null;
  sections: any[];
  resumePrincipal: string[];
  autreResume: string[];
}

export interface SearchResult {
  results: LegifranceItem[];
  count: number;
  totalResultNumber: number;
}

export interface ConsultResult {
  id: string;
  cid: string;
  nor: string;
  nature: string;
  titre: string;
  contenu: string;
  datePublication: string;
  dateSignature: string;
  etat: string;
 visa: string[];
   }

class LegifranceClient {
  private accessToken: string | null = null;
  private tokenExpiresAt = 0;

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiresAt) {
      return this.accessToken;
    }

    const clientId = process.env.CLIENT_ID;
    const clientSecret = process.env.CLIENT_SECRET;

    if (!clientId || !clientSecret) {
      throw new Error('CLIENT_ID / CLIENT_SECRET missing in .env');
    }

    const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

    const res = await fetch(LEGIFRANCE_OAUTH_URL, {
      method: 'POST',
      headers: {
        Authorization: `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'client_credentials',
        scope: 'openid',
      }),
    });

    if (!res.ok) {
      throw new Error(`OAuth failed: ${await res.text()}`);
    }

    const data: OAuthToken = await res.json();
    this.accessToken = data.access_token;
    this.tokenExpiresAt = Date.now() + (data.expires_in - 60) * 1000;

    return this.accessToken;
  }

  private async request<T>(url: string, body: unknown): Promise<T> {
    const token = await this.getAccessToken();

    const res = await fetch(url, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!res.ok) {
      const errorText = await res.text();
      throw new Error(`API error ${res.status}: ${errorText.substring(0, 200)}`);
    }

    return res.json();
  }

  async search(params: SearchParams): Promise<SearchResult> {
    const filtres: any[] = [];

    const natures = params.natures ?? ['LOI', 'ORDONNANCE', 'ARRETE', 'DECRET'];
    if (natures.length > 0) {
      filtres.push({ facette: 'NATURE', valeurs: natures });
    }

    if (params.dateFrom && params.dateTo) {
      filtres.push({
        facette: 'DATE_SIGNATURE',
        dates: {
          start: params.dateFrom,
          end: params.dateTo,
        },
      });
    }

    const body = {
      fond: params.fond ?? 'LODA_DATE',
      recherche: {
        filtres,
        sort: 'SIGNATURE_DATE_DESC',
        fromAdvancedRecherche: false,
        secondSort: 'ID',
        operateur: 'ET' as SearchOperator,
        typePagination: 'DEFAUT',
        pageNumber: params.page ?? 1,
        pageSize: params.pageSize ?? 50,
      },
    };

    const result = await this.request<any>(SEARCH_URL, body);

    return {
      results: result.results ?? [],
      count: (result.results?.length ?? 0),
      totalResultNumber: result.totalResultNumber ?? 0,
    };
  }

  async getJoWithNor(nor: string): Promise<ConsultResult | null> {
    try {
      const body = { nor };
      const result = await this.request<any>(`${CONSULT_URL}/getJoWithNor`, body);

      if (!result) return null;

      return {
        id: result.id ?? '',
        cid: result.cid ?? '',
        nor: result.nor ?? nor,
        nature: result.nature ?? '',
        titre: result.title ?? '',
        contenu: result.content ?? result.jorfText ?? '',
        datePublication: result.datePublication ?? '',
        dateSignature: result.dateSignature ?? '',
        etat: result.etat ?? '',
        visa: result.visa ?? [],
      };
    } catch (error) {
      return null;
    }
  }

  async lawDecree(cid: string): Promise<ConsultResult | null> {
    try {
      const body = { cid };
      const result = await this.request<any>(`${CONSULT_URL}/lawDecree`, body);

      if (!result) return null;

      return {
        id: result.id ?? '',
        cid: result.cid ?? cid,
        nor: result.nor ?? '',
        nature: result.nature ?? '',
        titre: result.titre ?? '',
        contenu: result.contenu ?? '',
        datePublication: result.datePublication ?? '',
        dateSignature: result.dateSignature ?? '',
        etat: result.etat ?? '',
        visa: result.visa ?? [],
      };
    } catch (error) {
      return null;
    }
  }

  async legiPart(cid: string): Promise<ConsultResult | null> {
    try {
      const body = { cid };
      const result = await this.request<any>(`${CONSULT_URL}/legiPart`, body);

      if (!result) return null;

      return {
        id: result.id ?? '',
        cid: result.cid ?? cid,
        nor: result.nor ?? '',
        nature: result.nature ?? '',
        titre: result.titre ?? '',
        contenu: result.contenu ?? '',
        datePublication: result.datePublication ?? '',
        dateSignature: result.dateSignature ?? '',
        etat: result.etat ?? '',
        visa: result.visa ?? [],
      };
    } catch (error) {
      return null;
    }
  }

  async jorfPart(cid: string): Promise<ConsultResult | null> {
    try {
      const body = { cid };
      const result = await this.request<any>(`${CONSULT_URL}/jorfPart`, body);

      if (!result) return null;

      return {
        id: result.id ?? '',
        cid: result.cid ?? cid,
        nor: result.nor ?? '',
        nature: result.nature ?? '',
        titre: result.titre ?? '',
        contenu: result.contenu ?? '',
        datePublication: result.datePublication ?? '',
        dateSignature: result.dateSignature ?? '',
        etat: result.etat ?? '',
        visa: result.visa ?? [],
      };
    } catch (error) {
      return null;
    }
  }

  async tableMatieres(cid: string, fond: string = 'LEGI'): Promise<any> {
    try {
      const body = { cid, fond };
      const result = await this.request<any>(`${CONSULT_URL}/legi/tableMatieres`, body);
      return result;
    } catch (error) {
      return null;
    }
  }
}

export const legifrance = new LegifranceClient();
