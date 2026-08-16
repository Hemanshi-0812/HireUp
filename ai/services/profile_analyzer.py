import requests
import os

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN")

def analyze_github_profile(username: str) -> dict:
    """Analyzes a GitHub profile by fetching their repositories and languages."""
    headers = {"Accept": "application/vnd.github.v3+json"}
    if GITHUB_TOKEN:
        headers["Authorization"] = f"token {GITHUB_TOKEN}"
        
    try:
        # Fetch user info
        user_url = f"https://api.github.com/users/{username}"
        user_response = requests.get(user_url, headers=headers)
        if user_response.status_code != 200:
            return {"error": "GitHub user not found or API limit reached."}
            
        user_data = user_response.json()
        
        # Fetch repos
        repos_url = f"https://api.github.com/users/{username}/repos?per_page=100&sort=updated"
        repos_response = requests.get(repos_url, headers=headers)
        repos = repos_response.json() if repos_response.status_code == 200 else []
        
        # Aggregate languages
        languages = {}
        total_stars = 0
        repo_names = []
        
        for repo in repos:
            if not repo.get("fork"):
                repo_names.append(repo.get("name"))
                total_stars += repo.get("stargazers_count", 0)
                lang = repo.get("language")
                if lang:
                    languages[lang] = languages.get(lang, 0) + 1
                    
        # Sort languages by frequency
        sorted_languages = sorted(languages.items(), key=lambda item: item[1], reverse=True)
        top_languages = [lang[0] for lang in sorted_languages[:5]]
        
        return {
            "username": username,
            "public_repos": user_data.get("public_repos"),
            "followers": user_data.get("followers"),
            "total_stars_earned": total_stars,
            "top_languages": top_languages,
            "recent_projects": repo_names[:5]
        }
    except Exception as e:
        print(f"Error in analyze_github_profile: {e}")
        return {"error": "An error occurred during GitHub analysis."}

def analyze_portfolio(url: str) -> str:
    """Mock analyzer for portfolio URL."""
    # In a real scenario, we might use BeautifulSoup to scrape text and feed it to the LLM.
    # For now, we will return a generic response structure.
    return {
        "url": url,
        "status": "Analyzed",
        "feedback": "Portfolio is accessible. We recommend ensuring clear sections for Projects, Skills, and Contact information."
    }
