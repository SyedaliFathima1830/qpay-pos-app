export default function Header() {
  return (
    <div className="w-full flex items-center justify-between px-10 py-5 sticky top-0 left-0 right-0 bg-white shadow-md">
      <div className="flex items-center">
        <img src="/assets/logo.svg" alt="Logo" className="h-8 w-auto" />
      </div>
      <div className="flex items-center gap-3 mr-8">
        <img
          src='/assets/profile.svg'
          alt="Profile"
          className="h-10 w-10 rounded-full object-cover"
        />
        <div className="text-left">
          <p className="font-sm text-gray-500">Hello</p>
          <p className="text-medium text-gray-600 font-bold">Thomas shellby</p>
        </div>
        <img src='/assets/downarrow.svg' alt="Logo" className="h-5 w-auto" />
      </div>
    </div>
  );
}
