export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-md">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900">Login</h2>
          <p className="mt-2 text-sm text-gray-600">
            Página de login em desenvolvimento
          </p>
        </div>
        
        <div className="text-center">
          <p className="text-sm text-gray-600">
            Ainda não tem uma conta?{" "}
            <a
              href="/register"
              className="font-medium text-blue-600 hover:text-blue-500"
            >
              Cadastre-se aqui
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
