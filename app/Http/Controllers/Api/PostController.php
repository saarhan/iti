<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\Api\StorePostRequest;
use App\Http\Requests\Api\UpdatePostRequest;
use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Support\Facades\Storage;

class PostController extends Controller
{
    public function index()
    {
        $posts = Post::with('user')->latest()->paginate(10);

        return PostResource::collection($posts);
    }

    public function store(StorePostRequest $request)
    {
        $data = $request->validated();
        $data['user_id'] = $request->user()->id;

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('posts', 'public');
        } else {
            unset($data['image']);
        }

        $post = Post::create($data);
        $post->load('user');

        return (new PostResource($post))
            ->additional(['message' => 'Post created successfully!'])
            ->response()
            ->setStatusCode(201);
    }

    public function show($slug)
    {
        $post = Post::with('user')->where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        return new PostResource($post);
    }

    public function update(UpdatePostRequest $request, $slug)
    {
        $post = Post::where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        $this->authorize('update', $post);

        $data = $request->validated();

        if ($request->hasFile('image')) {
            if ($post->image && Storage::disk('public')->exists($post->image)) {
                Storage::disk('public')->delete($post->image);
            }
            $data['image'] = $request->file('image')->store('posts', 'public');
        }

        $post->update($data);
        $post->load('user');

        return (new PostResource($post))
            ->additional(['message' => 'Post updated successfully!']);
    }

    public function destroy($slug)
    {
        $post = Post::where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        $this->authorize('delete', $post);

        $post->delete();

        return response()->json(['message' => 'Post deleted successfully.']);
    }

    public function trashed()
    {
        $posts = Post::onlyTrashed()->with('user')->latest('deleted_at')->paginate(10);

        return PostResource::collection($posts);
    }

    public function restore($slug)
    {
        $post = Post::onlyTrashed()->with('user')->where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        $this->authorize('restore', $post);

        $post->restore();

        return (new PostResource($post))
            ->additional(['message' => 'Post restored successfully.']);
    }

    public function forceDelete($slug)
    {
        $post = Post::withTrashed()->where('slug', $slug)->first();

        if (! $post) {
            return response()->json(['message' => 'Post not found.'], 404);
        }

        $this->authorize('forceDelete', $post);

        $post->forceDelete();

        return response()->json(['message' => 'Post permanently deleted.']);
    }
}
