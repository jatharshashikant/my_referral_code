from django.shortcuts import render
from django.http import JsonResponse


REFERRAL_DATA = {
    'referral_url': 'https://connectandearn.spectrum.com/SHASHIKANT!72ae1d66b3!a',
    'reward_amount': 150,
    'program_name': 'Connect + Earn',
    'currency': 'USD',
    'qualification_days': 60,
    'total_referrals': 0,   # could be pulled from DB later
    'total_earned': 0,
}


def index(request):
    """Renders the main landing page."""
    return render(request, 'referral/index.html', REFERRAL_DATA)


def api_referral_info(request):
    """JSON API — returns referral program details for the JS frontend."""
    return JsonResponse({
        'referral_url': REFERRAL_DATA['referral_url'],
        'reward_amount': REFERRAL_DATA['reward_amount'],
        'currency': REFERRAL_DATA['currency'],
        'qualification_days': REFERRAL_DATA['qualification_days'],
        'program_name': REFERRAL_DATA['program_name'],
    })


def api_stats(request):
    """JSON API — could be extended to pull live stats from a database."""
    return JsonResponse({
        'reward_per_referral': REFERRAL_DATA['reward_amount'],
        'referral_cap': None,          # None = no cap
        'qualification_days': REFERRAL_DATA['qualification_days'],
        'online_only': True,
    })
