<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\SoftDeletes; 
use Cviebrock\EloquentSluggable\Sluggable; 
use Illuminate\Support\Facades\Storage;

class Post extends Model
{
    use HasFactory;
    use SoftDeletes;
    use Sluggable;
    protected $fillable = ['title','slug','image', 'description','user_id']; 
    protected $dates =['deleted_at'];
    public function user(){
        return $this->belongsTo(User::class,'user_id'); 
    }
    
    public function getHumanReadableDateAttribute()
    {
        return Carbon::parse($this->created_at)->diffForHumans();
    }

    public function getImageUrlAttribute()
    {
        return $this->image ? asset('storage/'. $this->image ) : null;
    }
//delete image 
    protected static function boot()
    {
        parent::boot();
    
        static::forceDeleted(function ($post) {
            if (! $post->image) {
                return;
            }

            $imagePath = 'posts/' . basename($post->image);
            if (Storage::disk('public')->exists($imagePath)) {
                Storage::disk('public')->delete($imagePath);
            }
        });
    }
//Sluggable
        public function sluggable(): array
    {
        return [
            'slug' => [
                'source' => 'title' 
                
            ]
        ];
    }


}

