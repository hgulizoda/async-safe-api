$req = { Invoke-RestMethod -Uri http://localhost:3000/buy -Method POST -ContentType 'application/json' -Body '{"quantity":4}' }
$j1 = Start-Job -ScriptBlock $req
$j2 = Start-Job -ScriptBlock $req
Wait-Job $j1, $j2 | Receive-Job
Remove-Job $j1, $j2
Write-Host "--- Final product ---"
Invoke-RestMethod http://localhost:3000/product
