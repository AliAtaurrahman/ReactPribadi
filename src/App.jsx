import reactLogo from './assets/react.svg'
import htmlLogo from './assets/html.png'
import cssLogo from './assets/css-3.svg'
import gambarPetir from './assets/gambar petir (Aset game).png'
import golangLogo from './assets/png-transparent-golang-hd-logo.png'
import cumaOrangBiasa from './assets/photo_6082443362616592358_y (1).jpg'
import justAnObby4 from './assets/1753242005246.png'
import justAnObby from './assets/1736589542969.png'

function App() {
  

  return (
    <>
      <body id="home">
    <nav class="navbar navbar-expand-lg bg-primary shadow fixed-top">
      <div class="container">
        <img
          src={gambarPetir}
          alt="petir"
          width="30"
          height="30"
        />
        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link active" aria-current="page" href="#home">Home</a>
            </li>
            <li class="nav-item dropdown">
              <a
                class="nav-link dropdown-toggle"
                href="#"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                About Me
              </a>
              <ul class="dropdown-menu">
                <li><a class="dropdown-item" href="#skill">Skill</a></li>
                <li><a class="dropdown-item" href="#project">Project</a></li>
                <li><hr class="dropdown-divider" /></li>
                <li>
                  <a class="dropdown-item" href="#">Saran text</a>
                </li>
              </ul>
            </li>
            <li class="nav-item">
              <a class="nav-link disabled" aria-disabled="true">Disabled</a>
            </li>
          </ul>
          <form class="d-flex" role="search">
            <input
              class="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button class="btn btn-outline-success" type="submit">
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
    <div class="container-fluid py-4">
      <div class="p-5 mb-4 bg-info-subtle rounded-3">
        <div class="container-fluid py-5 text-center">
          <img
            src={cumaOrangBiasa}
            alt="Ali Ataurrahman"
            width="200"
          />
          <h1 class="display-5 fw-bold">
            I'm <span class="bg-success">Ali Ataurrahman</span>
          </h1>
          <p class="col-md-12">Game Creator || Web Designer</p>
        </div>
      </div>
          
    </div>
    <div class="container">
      <div class="row text-center">
        <div class="col">
          <h2>About Me</h2>
        </div>
      </div>
      <div class="row justify-content-center fs-5">
        <div class="col-4">
          <p>
            Halo nama saya Ali Ataurrahman. Saya berasal dari Bogor dan saya lahir di Jakarta pada 4 Agustus 2006. Lalu saya berkuliah
            di kampus swasta berletak di Bandung lebih tepatnya di Bojongsoang yaitu kampus Telkom University dan jurusan yang saya ambil
            yaitu S1 Informatika. Lalu kita lanjut di bidang keahlian saya jadi keahlian yang saya miliki yaitu membuat game akan tetapi 
            masih di platform game Roblox. Jadi game yang saya buat disana ada 6 yaitu Just an Obby (2022), Simple Obby (2022),
            Just an Obby 2 (April 2023), Tower Battle ( Juni 2023), Just an Obby 3 (Desember 2023) dan yang lagi saya kembangkan yaitu
            Just an Obby 4 : The Last Chapter. 
          </p>
        </div>
        <div class="col-4">
          <p>
            Jadi disini saya ingin memperkenalkan website pribadi saya untuk kalian semua. Disini saya ga banyak sih pencapaian yang baru saya raih
            tetapi ini mungkin bisa menjadi suatu media untuk saya memperkenalkan semua pencapaian saya di dalam website ini. Semoga kalian suka dan 
            jangan lupa mampir ke instagramnya aku @aliataurrahman dan subscribe channel YouTube saya IPAAliAtaurrahman disana aku upload semua
            konten2 aku disana! Enjoy aja and dah itu aja...!!!
          </p>
        </div>
      </div>
    </div>
    <h2 class="text-center" id="skill">Skill</h2>
    <div class="container py-4">
      <div class="row text-center">
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={golangLogo} class="card-img-top" alt="js" />
            <div class="card-body">
              <h5 class="card-title">Golang (Go language)</h5>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={htmlLogo} class="card-img-top" alt="html" />
            <div class="card-body">
              <h5 class="card-title">HTML</h5>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={cssLogo} class="card-img-top" alt="css" />
            <div class="card-body">
              <h5 class="card-title">CSS</h5>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={justAnObby4} class="card-img-top" alt="bootstrap" />
            <div class="card-body">
              <h5 class="card-title">Making a game in Roblox</h5>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div class="container py-4">
      <h2 class="text-center" id="project">Project</h2>
      <div class="row text-center">
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={justAnObby} class="card-img-top" alt="just an obby 1" />
            <div class="card-body">
              <h5 class="card-title">Just an Obby 1 (my first game in Roblox)</h5>
              <p class="card-text">
                Jadi ini game paling pertama saya di Roblox saat saya baru mengetahui dunia game developer yaitu Just an Obby 
                yang dirilis pada tanggal 31 Juli 2022. Saat itu saya masih kelas 11 peralihan dari kelas 10 dan di game ini 
                saya tidak mengambil konsep yang rumit hanya sebatas game parkour biasa dengan konsep sederhana tetapi banyak 
                dimainkan oleh orang-orang. Dan alhamdulillah sampai sekarang game ini masih banyak peminatnya termasuk adik saya.
              </p>
              <a href="#" class="btn btn-primary">click here!</a>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={justAnObby4} class="card-img-top" alt="Just an Obby 4" />
            <div class="card-body">
              <h5 class="card-title">Just an Obby 4 : The Last Chapter</h5>
              <p class="card-text">
                Ini adalah game ke 6 saya di Roblox yang saya buat ketika saat lagi libur kuliah lebih tepatnya di bulan Juni - September.
                Game ini masih dalam proses tahap pengembangan akan tetapi sudah mulai berprogress di rentang 75% pembangunan dan insyaallah
                akan dirilis pada bulan Agustus ini di platform Roblox lebih tepatnya di game Obby Creator.
              </p>
              <a href="#" class="btn btn-primary">click here!</a>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={gambarPetir} class="card-img-top" alt="petir" />
            <div class="card-body">
              <h5 class="card-title">Project 1</h5>
              <p class="card-text">
                Gaada projectan...
              </p>
              <a href="#" class="btn btn-primary">click here!</a>
            </div>
          </div>
        </div>
        <div class="col-3">
          <div class="card" style={{ width: "18rem", height: "20rem" }}>
            <img src={gambarPetir} class="card-img-top" alt="petir" />
            <div class="card-body">
              <h5 class="card-title">Project 1</h5>
              <p class="card-text">
                info projeknya a...
              </p>
              <a href="#" class="btn btn-primary">click here!</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </body>
    </>
  )
}

export default App
