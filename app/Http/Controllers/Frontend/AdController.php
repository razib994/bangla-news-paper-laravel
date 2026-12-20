<?php

namespace App\Http\Controllers\Frontend;

use App\Http\Controllers\Controller;
use App\Models\Ad;

class AdController extends Controller
{
    public function click(Ad $ad)
    {
        abort_unless($ad->link_url && preg_match('~^https?://~i', $ad->link_url), 404);
        $ad->increment('clicks');

        return redirect()->away($ad->link_url);
    }

    public function view(Ad $ad)
    {
        $ad->increment('impressions');

        return response()->noContent();
    }
}
