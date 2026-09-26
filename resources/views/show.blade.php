
@extends('layouts.app')

@section('title', 'Post Details')

@section('heading', 'Post Information')

@section('content')
    <p><strong>Title:</strong> {{ $post->title }}</p>
    <p><strong>Description:</strong> {{ $post->description }}</p>
    <p><strong>Posted by:</strong> {{ $post->user->name ?? 'Unknown' }}</p>
    <p><strong>Image:</strong> 
            @if ($post->image_url)
                <img src="{{ $post->image_url }}" alt="Post Image"width="100">
            @else
                No Image
            @endif
        </p>
    <p><strong>Created at:</strong> {{ $post->human_readable_date }}</p> 
    <a href="{{ route('posts.list') }}" class="btn btn-secondary">Back</a>
@endsection
