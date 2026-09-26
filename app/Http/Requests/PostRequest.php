<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class PostRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true; 
    }

    /**
     * Get the validation rules that apply to the request.
     */
    public function rules(): array
    {
        return [
            'title' => 'required|min:3|unique:posts,title,' . $this->route('id'),
            'description' => 'required|min:10', 
            'user_id' => 'required|exists:users,id',   
            // 'image' => 'nullable|image|mimes:jpg,png|max:2048', // jpg أو png
        ];
            
    if ($this->isMethod('POST')) {
        $rules['image'] = 'required|image|mimes:jpg,png|max:2048';
    }

    return $rules;
    }

    /**
     * Custom error messages for validation
     */
    public function messages(): array
    {
        return [
            'title.required' => 'The title is required.',
            'title.min' => 'The title must be at least 3 characters.',
            'title.unique' => 'The title must be unique.',
            'description.required' => 'The description is required.',
            'description.min' => 'The description must be at least 10 characters.',   
            'user_id.required' => 'The post creator is required.',
            'user_id.exists' => 'The selected post creator does not exist.',
        ];
    }
}