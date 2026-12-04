import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function NaturalNumbersConstruction() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                数えるための道具である「自然数」。私たちは幼い頃からこれに親しんでいますが、数学的に「自然数とは何か」を定義しようとすると、意外にも深い議論が必要になります。
                このセクションでは、自然数を特徴づける最小限のルールである<strong>ペアノの公理</strong>と、空集合のみを材料に自然数を作り上げる<strong>フォン・ノイマンの構成法</strong>を学び、数の正体に迫ります。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ペアノの公理</h2>

            <p>
                19世紀、ジュゼッペ・ペアノは自然数が満たすべき本質的な性質を、以下の5つの公理にまとめました。
            </p>

            <ContentBox type="axiom" title="Axiom 4.5-1 (ペアノの公理)">
                <p>
                    集合 <InlineMath math="\mathbb{N}" />、その特定の元 <InlineMath math="0" />、および写像 <InlineMath math="s \colon \mathbb{N} \to \mathbb{N}" />（後者関数：<InlineMath math="n" /> に対しその「次」の数を対応させる）について、以下を満たす。
                </p>
                <ol className="list-decimal list-inside space-y-4 mt-4 ml-4">
                    <li><InlineMath math="0 \in \mathbb{N}" /> である。</li>
                    <li>任意の <InlineMath math="n \in \mathbb{N}" /> に対して、<InlineMath math="s(n) \in \mathbb{N}" /> である。</li>
                    <li>任意の <InlineMath math="n \in \mathbb{N}" /> に対して、<InlineMath math="s(n) \neq 0" /> である。（<InlineMath math="0" /> は誰の後者でもない）。</li>
                    <li><InlineMath math="s(n) = s(m) \implies n = m" /> である。（後者関数は単射である）。</li>
                    <li><InlineMath math="\mathbb{N}" /> の部分集合 <InlineMath math="K" /> が「<InlineMath math="0 \in K" />」かつ「<InlineMath math="n \in K \implies s(n) \in K" />」を満たすなら、<InlineMath math="K = \mathbb{N}" /> である。</li>
                </ol>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-1 (ペアノの公理の確認)">
                <p><InlineMath math="\mathbb{N} = \{0, 1, 2, \dots\}" />、<InlineMath math="s(n) = n + 1" /> は、<InlineMath math="n + 1 \ne 0" />、<InlineMath math="n + 1 = m + 1 \Rightarrow n = m" /> が成り立ち、通常の数学的帰納法が (5) に当たるので、ペアノの公理をみたす。</p>
                <p className="mt-2">一方、<InlineMath math="X = \{0, 1, 2\}" />、<InlineMath math="s(0) = 1" />、<InlineMath math="s(1) = 2" />、<InlineMath math="s(2) = 0" /> は、<InlineMath math="s(2) = 0" /> により (3) をみたさないので、ペアノの公理を満たさない。</p>
            </ContentBox>

            <p className="mt-4">
                公理(5)はまさに「数学的帰納法の原理」そのものです。この一握りのルールから、足し算や掛け算、そして自然数の全構造が導き出されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">集合論的な自然数の構成</h2>

            <p>
                ペアノの公理は「性質」を述べていますが、集合論では「空集合」だけを使って、この公理を満たす実体を具体的に作ることができます。
            </p>

            <ContentBox type="definition" title="Definition 4.5-1 (フォン・ノイマンの自然数)">
                <p>
                    自然数 <InlineMath math="n" /> を、「自分より小さい自然数すべてを集めた集合」として構成する。
                </p>
                <ul className="list-disc list-inside space-y-4 mt-4 ml-4">
                    <li><InlineMath math="0 = \emptyset" /></li>
                    <li><InlineMath math="1 = \{0\} = \{ \emptyset \}" /></li>
                    <li><InlineMath math="2 = \{0, 1\} = \{ \emptyset, \{ \emptyset \} \}" /></li>
                    <li><InlineMath math="3 = \{0, 1, 2\} = \{ \emptyset, \{ \emptyset \}, \{ \emptyset, \{ \emptyset \} \} \}" /></li>
                </ul>
                <p className="mt-4">
                    一般に、<InlineMath math="n" /> の「次」の数 <InlineMath math="s(n)" /> は、次のように定義される：
                    <BlockMath math="s(n) = n \cup \{n\}" />
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.5-2 (フォン・ノイマンの自然数の確認)">
                <BlockMath math="\begin{aligned} s(2) &= 2 \cup \{2\} \\ &= \{\emptyset, \{\emptyset\}\} \cup \{\{\emptyset, \{\emptyset\}\}\} \\ &= \{\emptyset, \{\emptyset\}, \{\emptyset, \{\emptyset\}\}\} = 3 \end{aligned}" />
                <p><InlineMath math="3 = \{0, 1, 2\}" /> は3個の元をもち、<InlineMath math="2 \subset 3" />、<InlineMath math="2 \in 3" /> が成り立つ。</p>
            </ContentBox>

            <p>
                フォン・ノイマンの構成で得た自然数が、ペアノの公理を満たすことを確かめていきます。まず、後者関数が単射であることを示します。
            </p>

            <ContentBox type="proposition" title="Proposition 4.5-1 (後者関数の単射性)">
                <p>正則性公理のもとで、集合 <InlineMath math="n, m" /> が <InlineMath math="n \cup \{n\} = m \cup \{m\}" /> をみたすならば、<InlineMath math="n = m" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n \ne m" /> と仮定する。<InlineMath math="n \in n \cup \{n\} = m \cup \{m\}" /> かつ <InlineMath math="n \ne m" /> より <InlineMath math="n \in m" /> である。同様に <InlineMath math="m \in n" /> である。このとき集合 <InlineMath math="\{n, m\}" /> の元 <InlineMath math="n" /> は <InlineMath math="m \in n" /> により <InlineMath math="\{n, m\}" /> と交わり、元 <InlineMath math="m" /> も <InlineMath math="n \in m" /> により <InlineMath math="\{n, m\}" /> と交わる。これは正則性公理（Axiom 1.5-7）に反する。したがって <InlineMath math="n = m" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                後者関数の単射性を、具体的な値で確認しましょう。
            </p>

            <ContentBox type="example" title="Example 4.5-3 (後者関数の確認)">
                <BlockMath math="s(1) = 1 \cup \{1\} = \{\emptyset, \{\emptyset\}\} = 2" />
                <p><InlineMath math="s(2) = 3" /> であり、<InlineMath math="1 \ne 2" /> に対して <InlineMath math="s(1) \ne s(2)" /> である。また <InlineMath math="s(n) \ne 0 = \emptyset" /> は、<InlineMath math="n \in s(n)" /> より <InlineMath math="s(n)" /> が空でないことから従う。</p>
            </ContentBox>

            <p className="mt-4">
                この驚くべき構成法により、自然数 <InlineMath math="n" /> はちょうど <InlineMath math="n" /> 個の元を持つ集合となり、さらに包含関係 <InlineMath math="n \subset m" /> がそのまま大小関係 <InlineMath math="n \le m" /> と一致します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">帰納的定義の原理</h2>

            <p>
                自然数が構成されると、私たちは「前の値を使って次の値を定義する」という<strong>再帰的定義</strong>が可能になります。
            </p>

            <ContentBox type="theorem" title="Theorem 4.5-1 (帰納的定義の原理)">
                <p>
                    集合 <InlineMath math="X" />、その元 <InlineMath math="x_0 \in X" />、および写像 <InlineMath math="f \colon X \to X" /> が与えられたとき、
                    次を満たす写像 <InlineMath math="a \colon \mathbb{N} \to X" /> が一意に存在する。
                </p>
                <ol className="list-decimal list-inside mt-4 ml-4 space-y-2">
                    <li><InlineMath math="a(0) = x_0" /></li>
                    <li>任意の <InlineMath math="n \in \mathbb{N}" /> に対して、<InlineMath math="a(s(n)) = f(a(n))" /></li>
                </ol>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>（一意性）<InlineMath math="a, b" /> がともに条件をみたすとする。<InlineMath math="K = \{n \in \mathbb{N} \mid a(n) = b(n)\}" /> とおくと、<InlineMath math="a(0) = x_0 = b(0)" /> より <InlineMath math="0 \in K" /> であり、<InlineMath math="n \in K" /> ならば <InlineMath math="a(s(n)) = f(a(n)) = f(b(n)) = b(s(n))" /> より <InlineMath math="s(n) \in K" /> である。ペアノの公理 (5) により <InlineMath math="K = \mathbb{N}" /> である。</p>
                <p className="mt-2">（存在）<InlineMath math="G \subset \mathbb{N} \times X" /> が「<InlineMath math="(0, x_0) \in G" /> かつ <InlineMath math="(n, x) \in G \Rightarrow (s(n), f(x)) \in G" />」をみたすとき、<InlineMath math="G" /> を良い部分集合という。<InlineMath math="\mathbb{N} \times X" /> は良い部分集合であり、良い部分集合すべての共通部分を <InlineMath math="a" /> とすると <InlineMath math="a" /> も良い部分集合である。各 <InlineMath math="n" /> に対し、<InlineMath math="(n, x) \in a" /> となる <InlineMath math="x" /> がちょうど1つあることを帰納法で示す。</p>
                <p className="mt-2"><InlineMath math="n = 0" />：<InlineMath math="(0, x_0) \in a" /> である。<InlineMath math="(0, y) \in a" /> かつ <InlineMath math="y \ne x_0" /> とすると、<InlineMath math="a \setminus \{(0, y)\}" /> は良い部分集合である（<InlineMath math="s(n) \ne 0" /> により、<InlineMath math="(s(n), f(x))" /> は <InlineMath math="(0, y)" /> にならない）。これは <InlineMath math="a" /> の最小性に反する。</p>
                <p className="mt-2"><InlineMath math="n \to s(n)" />：<InlineMath math="n" /> に対する唯一の <InlineMath math="x_n" /> について <InlineMath math="(s(n), f(x_n)) \in a" /> である。<InlineMath math="(s(n), y) \in a" /> かつ <InlineMath math="y \ne f(x_n)" /> とすると、<InlineMath math="a \setminus \{(s(n), y)\}" /> は良い部分集合である。実際、<InlineMath math="(m, z) \in a \setminus \{(s(n), y)\}" /> に対して <InlineMath math="(s(m), f(z)) = (s(n), y)" /> となるのは、後者関数の単射性により <InlineMath math="m = n" /> であり、帰納法の仮定により <InlineMath math="z = x_n" /> となるが、このとき <InlineMath math="y = f(x_n)" /> となって仮定に反する。これも <InlineMath math="a" /> の最小性に反する。</p>
                <p className="mt-2">よって <InlineMath math="a" /> は写像のグラフであり、条件をみたす。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p>
                帰納的定義の原理を、具体的な関数の定義に適用してみましょう。
            </p>

            <ContentBox type="example" title="Example 4.5-4 (帰納的定義の例)">
                <p><InlineMath math="X = \mathbb{N}" />、<InlineMath math="x_0 = 1" />、<InlineMath math="f(x) = 2x" /> とすると、<InlineMath math="a(0) = 1" />、<InlineMath math="a(s(n)) = 2a(n)" /> をみたす <InlineMath math="a" /> が一意に存在し、<InlineMath math="a(1) = 2" />、<InlineMath math="a(2) = 4" />、<InlineMath math="a(3) = 8" /> と計算される。すなわち <InlineMath math="a(n) = 2^n" /> である。</p>
            </ContentBox>

            <p>
                自然数から整数・有理数・実数へと数の体系を広げていく際の出発点が、ここで構成した自然数です。その流れを、次の備考で概観します。
            </p>

            <ContentBox type="remark" title="ペアノ算術と数体系の構成">
                <p>帰納的定義の原理により、足し算を <InlineMath math="m + 0 = m" />、<InlineMath math="m + s(n) = s(m + n)" /> で、掛け算を <InlineMath math="m \cdot 0 = 0" />、<InlineMath math="m \cdot s(n) = m \cdot n + m" /> で定義できます。自然数から、整数、有理数、実数へと数を拡張する過程では、商集合（§3.3）が用いられます（実数の構成は 2-3 実解析で扱います）。</p>
            </ContentBox>

            <p className="mt-4">
                この原理により、例えば足し算 <InlineMath math="m + n" /> は「<InlineMath math="m" /> に後者関数を <InlineMath math="n" /> 回適用する」操作として厳密に定義できるようになります。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§4.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><strong>ペアノの公理</strong>は、自然数が持つべき本質的な5つの性質（特に帰納法）を定めたものである。</li>
                    <li><strong>フォン・ノイマンの構成法</strong>を使えば、空集合のみからペアノの公理を満たす「自然数」という実体を集合論的に作り出せる。</li>
                    <li><strong>帰納的定義の原理</strong>は、数列の漸化式のような再帰的な定義が常に数学的に正当であることを保証している。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
