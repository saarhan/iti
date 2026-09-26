
@extends('layouts.app')

@section('title', 'Post List')

@section('heading', 'Post List')

@section('content')
    <table class="table table-bordered">
        <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Slug</th>
            <th>image</th>
            <th>Posted By</th>
            <th>Created At</th>
            <th>Actions</th>
        </tr>
        @foreach ($posts as $post)
            <tr>
                <td>{{ $post->id }}</td>
                <td>{{ $post->title }}</td>
                <td>{{ $post->slug }}</td>
                <td>
            @if ($post->image_url)
                <img src="{{ $post->image_url }}" alt="Post Image"width="100">
            @else
                No Image
            @endif
            </td>
                <td>{{ $post->user->name ?? 'Unknown' }}</td>
                <td>{{ \Carbon\Carbon::parse($post->created_at)->format('Y-m-d') }}</td>
                <!-- \Carbon\Carbon::parse($post->created_at)->format('Y-m-d') -->
                <td>

                        <a href="{{ route('posts.show', $post->id) }}" class="btn btn-primary btn-sm">View</a>
                        <a href="{{ route('posts.edit', $post->id) }}" class="btn btn-warning btn-sm">Edit</a>

                        <form action="{{ route('posts.destroy', $post->id) }}" method="POST" style="display:inline;" onsubmit="return confirmDelete(event)">
                            @csrf
                            @method('DELETE')
                            <button type="submit" class="btn btn-danger btn-sm">Delete</button>
                        </form>
                </td>
            </tr>
        @endforeach
    </table>
    {{ $posts->links() }}

    <script>
        function confirmDelete(event) {
            event.preventDefault();
            let confirmation = confirm("Are you sure you want to delete this post?");
            if (confirmation) {
                event.target.submit();
            }
        }
    </script>

    <a href="{{ route('posts.index') }}" class="btn btn-secondary">Go to Create</a>
@endsection

