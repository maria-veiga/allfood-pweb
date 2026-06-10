import { useState } from "react";

import Navbar from "../components/Navbar";
import ProductCard from "../components/ProductCard";
import SideBar from "../components/SideBar";

import "./Home.css";

import maca from "../assets/maca.jpg";
import banana from "../assets/banana.jpg";
import tomate from "../assets/tomate.jpg";
import laranja from "../assets/laranja.jpg";

import batata from "../assets/batata.jpg";
import pimentao from "../assets/pimentao.jpg";
import rabanete from "../assets/rabanete.jpg";
import colorau from "../assets/colorau.jpg";

import sacola from "../assets/saco.jpg";
import brocolis from "../assets/brocolis.jpg";
import cenoura from "../assets/cenoura.jpg";
import azeite from "../assets/azeite.jpg";
import maracuja from "../assets/maracuja.jpg";
import cacau from "../assets/cacau.jpg";
import siriguela from "../assets/siriguela.jpg";
import oregano from "../assets/oregano.jpg";
import uvav from "../assets/uvav.jpg";
import melancia from "../assets/melancia.jpg";
import oleococo from "../assets/oleococo.jpg";
import sal from "../assets/sal.jpg";
import salgrosso from "../assets/salgrosso.jpg";
import coco from "../assets/coco.jpg";
import abacaxi from "../assets/abacaxi.jpg";
import goiaba from "../assets/goiaba.jpg";
import mamao from "../assets/mamao.jpg";


function Home() {

    const [categoriaSelecionada, setCategoriaSelecionada] = useState("Todos");
    const [menuAberto, setMenuAberto] = useState(false);
    const [pesquisa, setPesquisa] = useState("");

    const produtos = [

        {
            nome: "Maçã",
            preco: "R$ 8,99",
            imagem: maca,
            categoria: "Frutas"
        },

        {
            nome: "Banana",
            preco: "R$ 5,99",
            imagem: banana,
            categoria: "Frutas"
        },

        {
            nome: "Laranja",
            preco: "R$ 7,99",
            imagem: laranja,
            categoria: "Frutas"
        },

        {
            nome: "Tomate",
            preco: "R$ 9,99",
            imagem: tomate,
            categoria: "Verduras"
        },

        {
            nome: "Batata Inglesa",
            preco: "R$ 6,99",
            imagem: batata,
            categoria: "Verduras"
        },

        {
            nome: "Pimentões",
            preco: "R$ 2,99",
            imagem: pimentao,
            categoria: "Verduras"
        },

        {
            nome: "Rabanete",
            preco: "R$ 6,99",
            imagem: rabanete,
            categoria: "Verduras"
        },

        {
            nome: "Brócolis",
            preco: "R$ 8,99",
            imagem: brocolis,
            categoria: "Verduras"
        },

        {
            nome: "Cenoura",
            preco: "R$ 5,99",
            imagem: cenoura,
            categoria: "Verduras"
        },

        {
            nome: "Colorau",
            preco: "R$ 2,50",
            imagem: colorau,
            categoria: "Temperos"
        },

        {
            nome: "Sacola Eco",
            preco: "R$ 19,99",
            imagem: sacola,
            categoria: "Outros"
        },

        {
            nome: "Azeite de Oliva",
            preco: "R$ 19,99",
            imagem: azeite,
            categoria: "Outros"
        },

        {
            nome: "Maracujá",
            preco: "R$ 8,50",
            imagem: maracuja,
            categoria: "Frutas"
        },

        {
            nome: "Cacau",
            preco: "R$ 4,99",
            imagem: cacau,
            categoria: "Frutas"
        },

        {
            nome: "Oregano",
            preco: "R$ 2,99",
            imagem: oregano,
            categoria: "Temperos"
        },

        {
            nome: "Siriguela",
            preco: "R$ 6,99",
            imagem: siriguela,
            categoria: "Frutas"
        },

        {
            nome: "Uva Verde",
            preco: "R$ 6,99",
            imagem: uvav,
            categoria: "Frutas"
        },

        {
            nome: "Melacia",
            preco: "R$ 6,99",
            imagem: melancia,
            categoria: "Frutas"
        },

        {
            nome: "Óleo de Côco",
            preco: "R$ 14,99",
            imagem: oleococo,
            categoria: "Outros"
        },

        {
            nome: "Sal",
            preco: "R$ 0,99",
            imagem: sal,
            categoria: "Temperos"
        },
        
        {
            nome: "Sal Grosso",
            preco: "R$ 2,99",
            imagem: salgrosso,
            categoria: "Temperos"
        },

        {
            nome: "Côco",
            preco: "R$ 2,99",
            imagem: coco,
            categoria: "Frutas"
        },

        {
            nome: "Abacaxi",
            preco: "R$ 5,50",
            imagem: abacaxi,
            categoria: "Frutas"
        },

        {
            nome: "Goiaba",
            preco: "R$ 2,99",
            imagem: goiaba,
            categoria: "Frutas"
        },

        {
            nome: "Mamão",
            preco: "R$ 3,99",
            imagem: mamao,
            categoria: "Frutas"
        }

    ];

    const produtosFiltrados = produtos.filter((produto) => {

        const categoriaValida =
            categoriaSelecionada === "Todos" ||
            produto.categoria === categoriaSelecionada;
    
        const pesquisaValida =
            produto.nome
                .toLowerCase()
                .startsWith(
                    pesquisa.toLowerCase()
                );
    
        return categoriaValida && pesquisaValida;
    
    });

    return (
        <div className="home">

            <Navbar
                setCategoriaSelecionada={setCategoriaSelecionada}
                pesquisa={pesquisa}
                setPesquisa={setPesquisa}
            />

            <button
                className={`botao-menu ${menuAberto ? "aberto" : ""}`}
                onClick={() => setMenuAberto(!menuAberto)}
            >
                ☰
            </button>

            <SideBar
                menuAberto={menuAberto}
                setCategoriaSelecionada={setCategoriaSelecionada}
            />

            <div className="conteudo-home">

                <div className="produtos">

                    {produtosFiltrados.map((produto, index) => (

                        <ProductCard
                            key={index}
                            nome={produto.nome}
                            preco={produto.preco}
                            imagem={produto.imagem}
                        />

                    ))}

                </div>

            </div>

        </div>
    );
}

export default Home;