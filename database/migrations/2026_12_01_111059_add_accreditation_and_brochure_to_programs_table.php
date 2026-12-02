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
        Schema::table('programs', function (Blueprint $table) {
            $table->string('accreditation_grade')->nullable()->after('degree');
            $table->string('accreditation_sk')->nullable()->after('accreditation_grade');
            $table->string('brochure_url')->nullable()->after('accreditation_sk');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('programs', function (Blueprint $table) {
            $table->dropColumn(['accreditation_grade', 'accreditation_sk', 'brochure_url']);
        });
    }
};
