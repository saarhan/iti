<?php

namespace App\Http\Controllers;
use Illuminate\Support\Facades\Storage;

use App\Http\Requests\PostRequest;
use Illuminate\Http\Request;
use App\Models\Post;
use App\Models\User;

class PostController extends Controller
{


public function index()
{
        $users = User::all();
    $posts = Post::withTrashed()->latest()->paginate(10); 
    return view('index', compact('posts','users'));
}
//------------------------------------------



public function store(PostRequest $request)
{
    $data = $request->validated();

    $data['user_id'] = $request->user_id;
    //image
    if ($request->hasFile('image')) {
        $data['image'] = $request->file('image')->store('posts', 'public'); // حفظ الصورة في storage/app/public/posts
        // $data['image'] = $request->file('image')->storeAs(
        //     'posts', 
        //     $request->file('image')->getClientOriginalName(), //  file name
        //     'public' 
        // );
    }
    Post::create($data);

    return redirect()->route('posts.list')->with('success', 'Post created successfully!');
}

//------------------------------------------


public function update(PostRequest $request, $id)
{
    $post = Post::findOrFail($id);

    $data = $request->validated();
    


    if ($request->hasFile('image')) {
        if ($post->image && Storage::disk('public')->exists($post->image)) {
            Storage::disk('public')->delete($post->image);
        }
        $data['image'] = $request->file('image')->store('posts', 'public'); 
    }

    // تحديث البوست
    $post->update($data);

    return redirect()->route('posts.list')->with('success', 'Post updated successfully!');
}

//------------------------------------------
    


    public function list()
    {
        
        $posts = Post::paginate(10); 
        return view('list', compact('posts'));  
    }

    public function show($id)
    {
        $post = Post::find($id);

        if (!$post) {
            return redirect()->route('posts.list')->with('error', 'Post not found.');
        }

        return view('show', compact('post'));
    }

    public function destroy($id)
    {
        
        Post::destroy($id);

        return redirect()->route('posts.list');
    }


    public function edit($id)
{
    $post = Post::findOrFail($id);
    $users = User::all(); 
    return view('edit', compact('post', 'users'));
}

public function restore($id)
{
    $post = Post::onlyTrashed()->findOrFail($id); 
    $post->restore();

    return redirect()->route('posts.trashed')->with('success', 'Post restored successfully.');
}


public function trashed()
{
    // dd('dddd');
    $posts = Post::onlyTrashed()->latest('deleted_at')->paginate(10);
    
    return view('trashed', compact('posts'));
}
public function forceDelete($id)
{
    $post = Post::withTrashed()->findOrFail($id);
    $post->forceDelete();

    return redirect()->route('posts.trashed')->with('success', 'تم حذف المنشور نهائيًا.');
}
}