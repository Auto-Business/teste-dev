<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Character extends Model
{
    protected $fillable = [
        'id',
        'name',
        'status',
        'species',
        'type',
        'gender',
        'image',
    ];

    public $incrementing = false; // Importante: como o ID vem da API, desativa autoincremento
}
