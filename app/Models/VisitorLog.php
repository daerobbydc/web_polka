<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class VisitorLog extends Model
{
    protected $fillable = [
        'ip_address',
        'user_agent',
        'device_type',
        'platform',
        'browser',
        'city',
        'country',
        'latitude',
        'longitude',
        'url',
        'session_id',
    ];
}
