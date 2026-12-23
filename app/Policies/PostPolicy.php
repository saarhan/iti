<?php

namespace App\Policies;

use App\Models\Post;
use App\Models\User;
use Illuminate\Auth\Access\HandlesAuthorization;

class PostPolicy
{
    use HandlesAuthorization;

    public function update(User $user, Post $post): bool
    {
        return (int) $user->id === (int) $post->user_id;
    }

    public function delete(User $user, Post $post): bool
    {
        return (int) $user->id === (int) $post->user_id;
    }

    public function restore(User $user, Post $post): bool
    {
        return (int) $user->id === (int) $post->user_id;
    }

    public function forceDelete(User $user, Post $post): bool
    {
        return (int) $user->id === (int) $post->user_id;
    }
}
