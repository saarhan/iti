<?php

namespace App\Http\Requests\Api;

use App\Models\Post;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdatePostRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $slug = $this->route('slug') ?? $this->route('id');
        $postId = Post::where('slug', $slug)->value('id');

        return [
            'title' => ['required', 'min:3', Rule::unique('posts', 'title')->ignore($postId)],
            'description' => 'required|min:10',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:2048',
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'The title is required.',
            'title.min' => 'The title must be at least 3 characters.',
            'title.unique' => 'The title must be unique.',
            'description.required' => 'The description is required.',
            'description.min' => 'The description must be at least 10 characters.',
            'image.image' => 'The file must be an image.',
            'image.mimes' => 'The image must be a jpg or png file.',
            'image.max' => 'The image may not be greater than 2 MB.',
        ];
    }
}
