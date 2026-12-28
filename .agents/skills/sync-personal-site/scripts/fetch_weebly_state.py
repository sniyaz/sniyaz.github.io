#!/usr/bin/env python3
"""Fetch latest CV and profile links from https://sniyaz.weebly.com/cv.html."""

import json
import re
import urllib.request

HOME_URL = "https://sniyaz.weebly.com/"
CV_URL = "https://sniyaz.weebly.com/cv.html"


def fetch(url: str) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "blog-sync/1.0"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8", errors="replace")


def main() -> None:
    cv_html = fetch(CV_URL)

    cv_links = sorted(set(re.findall(r'href="(https?://[^"]+)"', cv_html)))
    drive_cv = next((u for u in cv_links if "drive.google.com" in u or u.lower().endswith(".pdf")), None)
    github_url = next((u for u in cv_links if "github.com/" in u), None)
    linkedin_url = next((u for u in cv_links if "linkedin.com/" in u), None)

    print(
        json.dumps(
            {
                "website_url": HOME_URL,
                "cv_page_url": CV_URL,
                "cv_url": drive_cv,
                "github_url": github_url,
                "linkedin_url": linkedin_url,
            },
            indent=2,
            ensure_ascii=False,
        )
    )


if __name__ == "__main__":
    main()
