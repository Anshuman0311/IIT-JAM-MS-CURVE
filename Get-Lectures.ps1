# Run from an extracted copy of the project. Existing video files are preserved.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$target = Join-Path -Path $PSScriptRoot -ChildPath 'Study Library\Lectures'
if (-not (Test-Path -LiteralPath $target -PathType Container)) { throw 'Extract the full project folder first.' }
$checks = Get-Content -LiteralPath (Join-Path -Path $PSScriptRoot -ChildPath SHA256SUMS)
foreach ($line in $checks) {
    if ($line -notmatch '^([a-f0-9]{64})  (Lectures-0[1-6]\.zip)$') { throw 'Invalid checksum line' }
    $expected = $Matches[1]
    $name = $Matches[2]
    $url = "https://github.com/Anshuman0311/IIT-JAM-MS-CURVE/releases/download/lectures-v1/$name"
    $archivePath = [IO.Path]::GetTempFileName()
    try {
        Write-Output "Downloading $name"
        Invoke-WebRequest -Uri $url -UseBasicParsing -OutFile $archivePath
        if ((Get-FileHash -LiteralPath $archivePath -Algorithm SHA256).Hash -ne $expected) { throw "Checksum mismatch for $name" }
        $archive = [IO.Compression.ZipFile]::OpenRead($archivePath)
        try {
            foreach ($entry in $archive.Entries) {
                if ($entry.FullName -notmatch '^Study Library/Lectures/([0-9]+\.[0-9]+\.mp4)$') { throw 'Unexpected file in lecture pack' }
                $dest = Join-Path -Path $target -ChildPath $Matches[1]
                if (Test-Path -LiteralPath $dest) {
                    if ((Get-Item -LiteralPath $dest).Length -ne $entry.Length) { throw "Existing file size differs for $dest" }
                    continue
                }
                [IO.Compression.ZipFileExtensions]::ExtractToFile($entry, $dest, $false)
            }
        } finally { $archive.Dispose() }
    } finally { Remove-Item -LiteralPath $archivePath -Force }
}
Write-Output 'All six lecture packs have been checked.'
