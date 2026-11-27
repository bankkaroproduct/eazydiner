"""Each bank's identifying wording. A build for one bank fails if another bank's survives.
Used by scripts/build.py so the app and the console are checked against the same list."""
WORDS = {'axis':['Axis','AXIS','Grab Deals','EDGE Rewards','EDGE Miles','Magnus','My Zone','AXISREWARDS'],
         'idfc':['IDFC','FIRST Rewards','Mayura','Millennia'],
         'sbi':['SBI Card','SimplyCLICK','SimplySAVE','MILES ELITE','Shop & Smile','SBIREWARDS'],
         'eazydiner':['EazyDiner','EazyPoints','PayEazy','EAZYREWARDS','Prime member']}

def leaks(bank_id, *texts):
    return sorted({b+':'+x for b, ws in WORDS.items() if b != bank_id for x in ws if any(x in t for t in texts)})
