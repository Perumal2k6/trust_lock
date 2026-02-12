export interface TwitterAnalysis {
    username: string;
    risk_score: number;
    verdict: string;
    tweets: number;
    account_age_days: number;
    followers: number;
    following: number;
    verified: boolean;
    reasons: string[];
}

export interface AnalysisCreate {
    username: string;
    platform: string;
    [key: string]: any;
}

export interface AnalysisOut {
    id: string;
    created_at: string;
    status: string;
    result: TwitterAnalysis | null;
    [key: string]: any;
}
