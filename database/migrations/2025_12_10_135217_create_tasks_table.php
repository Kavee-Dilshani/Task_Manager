<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tasks', function (Blueprint $table) { // use 'tasks' instead of 'task'
            $table->id();
            $table->string('title');
            $table->string('description')->nullable();
            $table->boolean('is_completed')->default(false);
            $table->date('due_date')->nullable();

            // Ensure both of these foreign keys exist:
            $table->foreignId('list_id')->constrained('lists')->onDelete('cascade');
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            //$table->foreignId('list_id')->constrained('lists')->onDelete('cascade'); // reference 'lists'
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tasks');
    }
};

