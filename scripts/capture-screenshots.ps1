# PowerShell Script to Capture Screenshots for Documentation
# Screenshots of JIRA, Application, Test Reports, etc.

param(
    [string]$ScreenshotDir = "C:\Users\ayush_utreja\Documents\copilot Capstone\screenshots"
)

Write-Host "Screenshot Capture Script for Agentic SDLC Documentation" -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""

# Create screenshots directory if it doesn't exist
if (-not (Test-Path $ScreenshotDir)) {
    New-Item -ItemType Directory -Path $ScreenshotDir -Force | Out-Null
    Write-Host "Created screenshots directory: $ScreenshotDir" -ForegroundColor Green
}

Write-Host "Screenshots will be saved to: $ScreenshotDir" -ForegroundColor Yellow
Write-Host ""

# Function to capture screenshot using .NET
function Capture-Screenshot {
    param(
        [string]$FilePath,
        [string]$Description
    )
    
    Write-Host "Preparing to capture: $Description" -ForegroundColor Yellow
    Write-Host "  File: $FilePath" -ForegroundColor Gray
    
    try {
        Add-Type -AssemblyName System.Windows.Forms
        Add-Type -AssemblyName System.Drawing
        
        # Get screen bounds
        $Screen = [System.Windows.Forms.SystemInformation]::VirtualScreen
        $Width = $Screen.Width
        $Height = $Screen.Height
        $Left = $Screen.Left
        $Top = $Screen.Top
        
        # Create bitmap
        $Bitmap = New-Object System.Drawing.Bitmap $Width, $Height
        $Graphics = [System.Drawing.Graphics]::FromImage($Bitmap)
        
        # Capture screen
        $Graphics.CopyFromScreen($Left, $Top, 0, 0, $Bitmap.Size)
        
        # Save to file
        $Bitmap.Save($FilePath, [System.Drawing.Imaging.ImageFormat]::Png)
        
        # Cleanup
        $Graphics.Dispose()
        $Bitmap.Dispose()
        
        Write-Host "  Captured successfully!" -ForegroundColor Green
        return $true
        
    } catch {
        Write-Host "  Error: $_" -ForegroundColor Red
        return $false
    }
}

# Instructions for manual screenshots
Write-Host "=== MANUAL SCREENSHOT INSTRUCTIONS ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "This script will guide you through capturing screenshots." -ForegroundColor White
Write-Host "For each screenshot:" -ForegroundColor White
Write-Host "  1. Navigate to the specified URL/location" -ForegroundColor White
Write-Host "  2. Press ENTER when ready to capture" -ForegroundColor White
Write-Host "  3. The screenshot will be saved automatically" -ForegroundColor White
Write-Host ""

# Screenshot 1: JIRA Story KAN-2
Write-Host "--- Screenshot 1: JIRA Story KAN-2 ---" -ForegroundColor Cyan
Write-Host "URL: https://uayush.atlassian.net/browse/KAN-2" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open browser to: https://uayush.atlassian.net/browse/KAN-2" -ForegroundColor White
Write-Host "  2. Make sure the JIRA story is fully visible" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture JIRA screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\01-jira-story-kan2.png" -Description "JIRA Story KAN-2"
Write-Host ""

# Screenshot 2: JIRA Project Board
Write-Host "--- Screenshot 2: JIRA Project Board ---" -ForegroundColor Cyan
Write-Host "URL: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Navigate to: https://uayush.atlassian.net/jira/software/projects/KAN/boards/1" -ForegroundColor White
Write-Host "  2. Make sure the board is visible" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture JIRA Board screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\02-jira-board.png" -Description "JIRA Project Board"
Write-Host ""

# Screenshot 3: QuoteGenie Application
Write-Host "--- Screenshot 3: QuoteGenie Application ---" -ForegroundColor Cyan
Write-Host "URL: file:///C:/Users/ayush_utreja/Documents/QuoteGenie/index.html" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open browser to: file:///C:/Users/ayush_utreja/Documents/QuoteGenie/index.html" -ForegroundColor White
Write-Host "  2. Make sure the application is fully loaded" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture QuoteGenie screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\03-quotegenie-app.png" -Description "QuoteGenie Application"
Write-Host ""

# Screenshot 4: Test Report (if opened in browser/VS Code)
Write-Host "--- Screenshot 4: Test Report ---" -ForegroundColor Cyan
Write-Host "File: Documents\test-cases\quote-genie\test-results\fallback-quotes-test-report.md" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open the test report in VS Code or browser" -ForegroundColor White
Write-Host "  2. Show the test results section" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Test Report screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\04-test-report.png" -Description "Test Report"
Write-Host ""

# Screenshot 5: Test Suite Index
Write-Host "--- Screenshot 5: Test Suite Index ---" -ForegroundColor Cyan
Write-Host "File: Documents\test-cases\quote-genie\test-suite-index.md" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open test-suite-index.md in VS Code" -ForegroundColor White
Write-Host "  2. Show the overview section with test counts" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Test Suite Index screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\05-test-suite-index.png" -Description "Test Suite Index"
Write-Host ""

# Screenshot 6: Gherkin Test Feature File
Write-Host "--- Screenshot 6: Gherkin Feature File ---" -ForegroundColor Cyan
Write-Host "File: Documents\test-cases\quote-genie\manual-tests\search.feature" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open search.feature in VS Code" -ForegroundColor White
Write-Host "  2. Show a test scenario with priority comments" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Feature File screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\06-feature-file.png" -Description "Gherkin Feature File"
Write-Host ""

# Screenshot 7: Agent Definition File
Write-Host "--- Screenshot 7: Orchestrator Agent ---" -ForegroundColor Cyan
Write-Host "File: agents\orchestrator_agent\.agent.md" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open orchestrator_agent\.agent.md in VS Code" -ForegroundColor White
Write-Host "  2. Show the YAML frontmatter or workflow section" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Agent File screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\07-orchestrator-agent.png" -Description "Orchestrator Agent"
Write-Host ""

# Screenshot 8: Git Repository / Git Log
Write-Host "--- Screenshot 8: Git Repository ---" -ForegroundColor Cyan
Write-Host "Terminal Command: git log --oneline --graph --all -10" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Run: git log --oneline --graph --all -10" -ForegroundColor White
Write-Host "  2. Make sure the git log is visible in terminal" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Git Log screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\08-git-log.png" -Description "Git Repository Log"
Write-Host ""

# Screenshot 9: VS Code Explorer showing project structure
Write-Host "--- Screenshot 9: Project Structure ---" -ForegroundColor Cyan
Write-Host "VS Code Explorer View" -ForegroundColor Yellow
Write-Host ""
Write-Host "Instructions:" -ForegroundColor White
Write-Host "  1. Open VS Code with the copilot Capstone workspace" -ForegroundColor White
Write-Host "  2. Expand the Explorer to show agents/, Documents/, scripts/" -ForegroundColor White
Write-Host "  3. Press ENTER when ready to capture" -ForegroundColor White
$null = Read-Host "Press ENTER to capture Project Structure screenshot"
Start-Sleep -Seconds 1
Capture-Screenshot -FilePath "$ScreenshotDir\09-project-structure.png" -Description "Project Structure"
Write-Host ""

# List all captured screenshots
Write-Host ""
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "Screenshot Capture Complete!" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Screenshots saved to: $ScreenshotDir" -ForegroundColor Yellow
Write-Host ""
Write-Host "Captured screenshots:" -ForegroundColor Cyan
Get-ChildItem $ScreenshotDir -Filter "*.png" | ForEach-Object {
    $size = [math]::Round($_.Length / 1KB, 2)
    Write-Host "  $($_.Name) - $size KB" -ForegroundColor White
}
Write-Host ""
Write-Host "Next steps:" -ForegroundColor Yellow
Write-Host "  1. Open AGENT-DOCUMENTATION-SUMMARY.docx in Word" -ForegroundColor White
Write-Host "  2. Navigate to 'Screenshots and Visual Evidence' section" -ForegroundColor White
Write-Host "  3. Insert > Pictures > Select screenshots from: $ScreenshotDir" -ForegroundColor White
Write-Host "  4. Add captions to each screenshot" -ForegroundColor White
Write-Host ""
Write-Host "Screenshot filenames are numbered for easy insertion order!" -ForegroundColor Green
