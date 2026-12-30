# Sincroniza PROGRESSO.md do projeto original do jogo para o site Hollow World
$ErrorActionPreference = "Stop"

$SiteDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$SourceCandidates = @(
  (Join-Path $SiteDir "..\BleachOnline-0.4.2-alpha\PROGRESSO.md"),
  (Join-Path $SiteDir "..\BleachOnline-0.4.1-alpha\PROGRESSO.md")
)

$SourceFile = $SourceCandidates | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $SourceFile) {
  Write-Error "Arquivo PROGRESSO.md original nao encontrado em ..\BleachOnline-0.4.2-alpha ou ..\BleachOnline-0.4.1-alpha."
  exit 1
}

$DestMd = Join-Path $SiteDir "PROGRESSO.md"
$DestJs = Join-Path $SiteDir "progresso-data.js"

Copy-Item -Path $SourceFile -Destination $DestMd -Force

$Content = [System.IO.File]::ReadAllText($DestMd, [System.Text.Encoding]::UTF8)
$JsonContent = $Content | ConvertTo-Json -Compress
$JsOutput = "// Gerado automaticamente por sincronizar-progresso.ps1 a partir de PROGRESSO.md`r`nwindow.PROGRESSO_MD_CONTENT = $JsonContent;`r`n"

[System.IO.File]::WriteAllText($DestJs, $JsOutput, [System.Text.UTF8Encoding]::new($false))

Write-Host "Sincronizado com sucesso:"
Write-Host "  Origem: $SourceFile"
Write-Host "  Destino MD: $DestMd"
Write-Host "  Destino JS: $DestJs"
