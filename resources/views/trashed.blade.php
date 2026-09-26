@extends('layouts.app')
<!-- dd('iam her') -->

@section('title', 'Trashed Posts')

@section('heading', 'Trashed Posts')

@section('content')
    <table class="table table-bordered">
        <thead>
            <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Slug</th>

                <th>Deleted At</th>
                <th>Actions</th>
            </tr>
        </thead>
        <tbody>
            @forelse ($posts as $post)
                <tr>
                    <td>{{ $post->id }}</td>
                    <td>{{ $post->title }}</td>
                    <td>{{ $post->slug }}</td>
                    <td>{{ \Carbon\Carbon::parse($post->deleted_at)->format('Y-m-d') }}</td>
                    
                    <td>
                        <form action="{{ route('posts.restore', $post->id) }}" method="POST" style="display:inline;">
                            @csrf
                            @method('PUT')
                            <button type="submit" class="btn btn-warning btn-sm">Restore</button>
                        </form>
                        <form action="{{ route('posts.forceDelete', $post->id) }}" method="POST" style="display:inline;">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-danger btn-sm" onclick="return confirm('Are you sure you want to delete this post?')">Delete</button>
                        </form>
                    </td>
                </tr>
            @empty
                <tr>
                    <td colspan="4" class="text-center">No trashed posts found.</td>
                </tr>
            @endforelse
        </tbody>
    </table>
    {{ $posts->links() }}
@endsection