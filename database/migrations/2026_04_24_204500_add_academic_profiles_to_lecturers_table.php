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
        Schema::table('lecturers', function (Blueprint $table) {
            $table->string('sinta_url')->nullable()->after('bio');
            $table->string('scholar_url')->nullable()->after('sinta_url');
            $table->string('scopus_url')->nullable()->after('scholar_url');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('lecturers', function (Blueprint $table) {
            $table->dropColumn(['sinta_url', 'scholar_url', 'scopus_url']);
        });
    }
};
