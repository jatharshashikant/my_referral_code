from django.shortcuts import render


def index(request):
    context = {
        'referral_url': 'https://connectandearn.spectrum.com/SHASHIKANT!72ae1d66b3!a',
        'reward_amount': '$150',
        'program_name': 'Connect + Earn',
    }
    return render(request, 'referral/index.html', context)
