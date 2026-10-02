<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        if (Schema::hasColumn('posts', 'creator')) {
            DB::statement('ALTER TABLE posts MODIFY creator VARCHAR(255) NULL');
        }

        if (Schema::hasColumn('posts', 'description')) {
            DB::statement('ALTER TABLE posts MODIFY description TEXT NOT NULL');
        }

        if (! Schema::hasColumn('posts', 'user_id')) {
            Schema::table('posts', function (Blueprint $table) {
                $table->unsignedBigInteger('user_id')->nullable()->after('description');
                $table->foreign('user_id')->references('id')->on('users')->cascadeOnDelete();
            });
        }
    }

    public function down()
    {
        // user_id may already belong to the create migration, and shrinking
        // description back to varchar would cut stored text.
    }
};
