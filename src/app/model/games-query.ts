export class GamesQuery {

    // Paràmetres
    private baseUrl: string;
    private platform: string;
    private category: string;
    private sortingCriteria: string;

    constructor(baseUrl: string, platform: string, category: string, sortingCriteria: string) {
        this.baseUrl = baseUrl;
        this.platform = platform;
        this.category = category;
        this.sortingCriteria = sortingCriteria;
    }

    public getBaseUrl(): string { return this.baseUrl; }
    public setBaseUrl(baseUrl: string): void { this.baseUrl = baseUrl; }

    public getPlatform(): string { return this.platform; }
    public setPlatform(platform: string): void { this.platform = platform; }

    public getCategory(): string { return this.category; }
    public setCategory(category: string): void { this.category = category; }

    public getSortingCriteria(): string { return this.sortingCriteria; }
    public setSortingCriteria(sortingCriteria: string): void { this.sortingCriteria = sortingCriteria; }

    public getQuery(): string {
        let query = this.baseUrl;

        if (this.platform) query += "?" + this.platform;

        if (this.category) {
            if (query.includes("?")) query += "&" + this.category;
            else query += "?" + this.category;
        }
        if (this.sortingCriteria) {
            if (query.includes("?")) query += "&" + this.sortingCriteria;
            else query += "?" + this.sortingCriteria;
        }
        return query;
    }
}
