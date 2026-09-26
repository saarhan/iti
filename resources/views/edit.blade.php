

@extends('layouts.app')

@section('title', 'Edit Post')

@section('heading', 'Edit Post')

@section('content')
    @if ($errors->any())
        <div class="alert alert-danger">
            <ul>
                @foreach ($errors->all() as $error)
                    <li>{{ $error }}</li>
                @endforeach
            </ul>
        </div>
    @endif

    <form action="{{ route('posts.update', $post->id) }}" method="POST"enctype="multipart/form-data">
        @csrf
        @method('PUT')

        <div class="mb-3">
            <label class="form-label">Title</label>
            <input type="text" name="title" class="form-control" value="{{ $post->title }}" >
        </div>
        <div class="mb-3">
            <label class="form-label">Description</label>
            <textarea name="description" class="form-control">{{ $post->description }}</textarea>
            </div>

            <div class="mb-3">
    <label class="form-label">Image</label>
    <input type="file" name="image" class="form-control">
    @error('image')
        <div class="text-danger">{{ $message }}</div>
    @enderror

    @if ($post->image_url) <!-- display Current Image -->
        <img src="{{ $post->image_url }}" alt="Current Image" width="100" class="mt-2">
    @endif
</div>
            <div class="mb-3">
    <label class="form-label">Post Creator</label>
    <select name="user_id" class="form-control">
        @foreach ($users as $user)
            <option value="{{ $user->id }}" {{ $post->user_id == $user->id ? 'selected' : '' }}>
                {{ $user->name }}
            </option>
        @endforeach
    </select>
</div>
</div>

        <button type="submit" class="btn btn-success">Update</button>
        <a href="{{ route('posts.list') }}" class="btn btn-secondary">Cancel</a>
    </form>
@endsection