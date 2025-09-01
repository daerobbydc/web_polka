<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('academic_calendars', function (Blueprint $table) {
            $table->id();
            $table->string('title');
            $table->text('description')->nullable();
            $table->enum('event_type', ['registration', 'lecture', 'mid_exam', 'final_exam', 'holiday', 'graduation', 'other']);
            $table->date('start_date');
            $table->date('end_date');
            $table->string('academic_year'); // e.g., "2024/2025"
            $table->enum('semester', ['ganjil', 'genap']);
            $table->boolean('is_active')->default(true);
            $table->integer('priority')->default(0); // untuk urutan tampilan
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('academic_calendars');
    }
};