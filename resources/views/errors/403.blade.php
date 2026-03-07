<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Akses Ditolak - Politeknik Krakatau</title>
    
    {{-- Vite CSS --}}
    @vite(['resources/css/app.css'])
</head>
<body class="bg-gray-50">
    <div class="min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div class="max-w-md w-full space-y-8 text-center">
            <div>
                <div class="mx-auto h-24 w-24 flex items-center justify-center rounded-full bg-red-100">
                    <span class="text-4xl">🚫</span>
                </div>
                <h1 class="mt-6 text-3xl font-bold text-gray-900">
                    Akses Ditolak
                </h1>
                <p class="mt-2 text-gray-600">
                    Anda tidak memiliki izin untuk mengakses halaman ini.
                </p>
            </div>

            <div class="space-y-4">
                <p class="text-sm text-gray-500">
                    Halaman ini hanya dapat diakses oleh pengguna dengan role yang sesuai.
                </p>

                <div class="flex flex-col space-y-3">
                    <a href="{{ route('login') }}"
                       class="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Masuk dengan Akun Lain
                    </a>

                    <a href="{{ url('/') }}"
                       class="w-full flex justify-center py-2 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Kembali ke Beranda
                    </a>
                </div>
            </div>

            <div class="mt-8">
                <div class="rounded-md bg-yellow-50 p-4">
                    <div class="flex">
                        <div class="flex-shrink-0">
                            <span class="text-yellow-400">ℹ️</span>
                        </div>
                        <div class="ml-3">
                            <h3 class="text-sm font-medium text-yellow-800">
                                Butuh Bantuan?
                            </h3>
                            <div class="mt-2 text-sm text-yellow-700">
                                <p>Hubungi administrator sistem untuk mendapatkan akses yang diperlukan.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>