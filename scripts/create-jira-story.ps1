# Create JIRA Story for QuoteGenie
# This script creates a story in the KAN project using JIRA REST API

$jiraUrl = "https://uayush.atlassian.net"
$email = "uayush@gmail.com"
$apiToken = "YOUR_JIRA_API_TOKEN_HERE"
$projectKey = "KAN"

# Create base64 encoded credentials
$credentials = "${email}:${apiToken}"
$base64Credentials = [Convert]::ToBase64String([Text.Encoding]::ASCII.GetBytes($credentials))

# Story details - Using Atlassian Document Format (ADF)
$storyData = @{
    fields = @{
        project = @{
            key = $projectKey
        }
        summary = "QuoteGenie - Keyword-based Quote Search Application"
        description = @{
            type = "doc"
            version = 1
            content = @(
                @{
                    type = "paragraph"
                    content = @(
                        @{
                            type = "text"
                            text = "Create a lightweight web application that allows users to search for inspirational quotes based on keywords."
                        }
                    )
                }
                @{
                    type = "heading"
                    attrs = @{ level = 3 }
                    content = @(
                        @{
                            type = "text"
                            text = "User Story"
                        }
                    )
                }
                @{
                    type = "paragraph"
                    content = @(
                        @{
                            type = "text"
                            text = "As a user seeking inspiration, I want to search for quotes by entering keywords, so that I can quickly find relevant inspirational content."
                        }
                    )
                }
                @{
                    type = "heading"
                    attrs = @{ level = 3 }
                    content = @(
                        @{
                            type = "text"
                            text = "Key Features"
                        }
                    )
                }
                @{
                    type = "bulletList"
                    content = @(
                        @{
                            type = "listItem"
                            content = @(
                                @{
                                    type = "paragraph"
                                    content = @(@{ type = "text"; text = "Keyword-based quote search" })
                                }
                            )
                        }
                        @{
                            type = "listItem"
                            content = @(
                                @{
                                    type = "paragraph"
                                    content = @(@{ type = "text"; text = "Display up to 10 relevant quotes" })
                                }
                            )
                        }
                        @{
                            type = "listItem"
                            content = @(
                                @{
                                    type = "paragraph"
                                    content = @(@{ type = "text"; text = "Copy quotes to clipboard" })
                                }
                            )
                        }
                        @{
                            type = "listItem"
                            content = @(
                                @{
                                    type = "paragraph"
                                    content = @(@{ type = "text"; text = "Random quote feature" })
                                }
                            )
                        }
                        @{
                            type = "listItem"
                            content = @(
                                @{
                                    type = "paragraph"
                                    content = @(@{ type = "text"; text = "Mobile-responsive design" })
                                }
                            )
                        }
                    )
                }
                @{
                    type = "heading"
                    attrs = @{ level = 3 }
                    content = @(@{ type = "text"; text = "Technical Stack" })
                }
                @{
                    type = "bulletList"
                    content = @(
                        @{
                            type = "listItem"
                            content = @(@{
                                type = "paragraph"
                                content = @(@{ type = "text"; text = "Frontend: HTML/CSS/JavaScript (vanilla)" })
                            })
                        }
                        @{
                            type = "listItem"
                            content = @(@{
                                type = "paragraph"
                                content = @(@{ type = "text"; text = "API: Quotable API (free, open-source)" })
                            })
                        }
                        @{
                            type = "listItem"
                            content = @(@{
                                type = "paragraph"
                                content = @(@{ type = "text"; text = "Deployment: localhost" })
                            })
                        }
                    )
                }
                @{
                    type = "paragraph"
                    content = @(
                        @{
                            type = "text"
                            text = "Requirements Document: Documents/requirements/quote-genie/requirements.md"
                        }
                    )
                }
                @{
                    type = "paragraph"
                    content = @(
                        @{
                            type = "text"
                            text = "Git Commit: 97b36b6b4512e2c1765aabe49654246e9f604787"
                        }
                    )
                }
            )
        }
        issuetype = @{
            name = "Story"
        }
        labels = @("quote-search", "frontend", "api-integration", "lightweight")
    }
} | ConvertTo-Json -Depth 20

# Create the issue
Write-Host "Creating JIRA story in KAN project..." -ForegroundColor Cyan

try {
    $response = Invoke-RestMethod `
        -Uri "$jiraUrl/rest/api/3/issue" `
        -Method Post `
        -Headers @{
            "Authorization" = "Basic $base64Credentials"
            "Content-Type" = "application/json"
        } `
        -Body $storyData
    
    $issueKey = $response.key
    $issueUrl = "$jiraUrl/browse/$issueKey"
    
    Write-Host ""
    Write-Host "✅ Success! JIRA story created:" -ForegroundColor Green
    Write-Host "Story ID: $issueKey" -ForegroundColor Yellow
    Write-Host "URL: $issueUrl" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Next steps:" -ForegroundColor Cyan
    Write-Host "1. View story: $issueUrl"
    Write-Host "2. Update requirements.md with story ID: $issueKey"
    Write-Host "3. Add acceptance criteria to the story"
    Write-Host ""
    
    # Save the story details to a file
    $storyInfo = @{
        storyId = $issueKey
        storyUrl = $issueUrl
        createdAt = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    } | ConvertTo-Json
    
    $storyInfo | Out-File "Documents/requirements/quote-genie/jira-story-info.json"
    Write-Host "Story info saved to: Documents/requirements/quote-genie/jira-story-info.json" -ForegroundColor Green
    
    # Return the story key for further processing
    return $issueKey
    
} catch {
    Write-Host ""
    Write-Host "❌ Error creating JIRA story:" -ForegroundColor Red
    Write-Host $_.Exception.Message -ForegroundColor Red
    Write-Host ""
    Write-Host "Troubleshooting:" -ForegroundColor Yellow
    Write-Host "1. Verify API token is valid"
    Write-Host "2. Check project key 'KAN' exists"
    Write-Host "3. Ensure you have permission to create issues"
    Write-Host "4. Try creating manually: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1"
    Write-Host ""
    
    if ($_.Exception.Response) {
        $reader = New-Object System.IO.StreamReader($_.Exception.Response.GetResponseStream())
        $responseBody = $reader.ReadToEnd()
        Write-Host "API Response:" -ForegroundColor Yellow
        Write-Host $responseBody
    }
}
