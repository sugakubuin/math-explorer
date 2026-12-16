import { InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function VectorSpaceExamples() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で学んだ8つの公理を満たす「ベクトル空間」には、私たちが普段「ベクトル」として扱っているもの以外にも多くの種類があります。
                ここでは、線形代数学で頻繁に登場する代表的なベクトル空間の例をいくつか見てみましょう。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">数ベクトル空間と多項式空間</h2>

            <p className="leading-relaxed">
                最も基本的なベクトル空間は、<InlineMath math="n" /> 個の実数（または複素数）を並べた<b>数ベクトル空間</b>です。
                成分どうしの足し算と、各成分へのスカラー倍が定義されており、8つの公理をすべて満たします。
            </p>

            <ContentBox type="example" title="Example 1.2-1 （数ベクトル空間）">
                <ul className="list-disc pl-5 space-y-1">
                    <li>
                        <strong>実数ベクトル空間 <InlineMath math="\mathbb{R}^n" />：</strong> 要素が実数である <InlineMath math="n" /> 次元列ベクトル（または行ベクトル）の集合。
                    </li>
                    <li>
                        <strong>複素数ベクトル空間 <InlineMath math="\mathbb{C}^n" />：</strong> 要素が複素数である <InlineMath math="n" /> 次元ベクトルの集合。スカラー体も通常は <InlineMath math="\mathbb{C}" /> とする。
                    </li>
                </ul>
                <p className="mt-2">たとえば <InlineMath math="\mathbb{C}^2" /> では、複素スカラー <InlineMath math="i" /> を掛けて <InlineMath math="i(1,i)=(i,\,i^2)=(i,-1)" /> のように計算でき、結果も <InlineMath math="\mathbb{C}^2" /> に属する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                次に、多項式の集合を考えます。<InlineMath math="n" /> 次以下の実数係数多項式の集合を <InlineMath math="\mathbb{R}[x]_{\le n}" /> と書きます（<InlineMath math="P_n(x)" /> と書くこともあります）。
                この集合もベクトル空間となり、多項式の加法と実数倍の法則がそのままベクトル空間の公理を満たします。
            </p>

            <ContentBox type="example" title="Example 1.2-2 （多項式空間）">
                <p>
                    <InlineMath math="p(x) = 2x^2 + 3x + 1" />、<InlineMath math="q(x) = -x^2 + 5" /> とすると、<br />
                    <strong>和：</strong> <InlineMath math="(p + q)(x) = x^2 + 3x + 6" /> （これも2次以下の多項式）<br />
                    <strong>スカラー倍：</strong> <InlineMath math="(3p)(x) = 6x^2 + 9x + 3" /> （これも2次以下の多項式）<br />
                    となる。このとき零ベクトルは定数関数 <InlineMath math="0" /> である。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">関数空間と行列空間</h2>

            <p className="leading-relaxed">
                閉区間 <InlineMath math="[a, b]" /> 上で定義された実数値連続関数全体の集合を <InlineMath math="C[a, b]" /> とします。
                関数の和やスカラー倍は、各点 <InlineMath math="x" /> ごとに足したり掛けたりすることで定義され、連続関数の和もスカラー倍も連続になるため、この集合は和とスカラー倍について閉じています。
                数ベクトル空間や多項式空間とは異なり、この空間は有限個のパラメータ（例えば <InlineMath math="n" /> 個の実数）では表し切れない「無限次元」のベクトル空間であるという特徴があります。
            </p>

            <ContentBox type="example" title="Example 1.2-3 （連続関数空間）">
                <p><InlineMath math="C[a, b]" /> はベクトル空間の公理を満たす。たとえば <InlineMath math="f(x)=\sin x" />、<InlineMath math="g(x)=x" /> に対し、<InlineMath math="(2f-g)(x)=2\sin x-x" /> も連続関数であり、<InlineMath math="C[a,b]" /> の元である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                続いて、行列の集合を考えます。成分が実数である <InlineMath math="m \times n" /> 行列全体の集合を <InlineMath math="M_{m \times n}(\mathbb{R})" /> とすると、行列の和・スカラー倍に関する演算規則により実ベクトル空間となります。
                とくに <InlineMath math="m = n" /> の正方行列の空間 <InlineMath math="M_{n}(\mathbb{R})" /> では行列の積（乗法）も定義されていますが、ベクトル空間としては和とスカラー倍のみに注目します。
            </p>

            <ContentBox type="example" title="Example 1.2-4 （行列空間）">
                <p><InlineMath math="A=\begin{pmatrix}1&0\\2&3\end{pmatrix}" />、<InlineMath math="B=\begin{pmatrix}0&1\\-1&2\end{pmatrix}" /> とすると、<InlineMath math="A+B=\begin{pmatrix}1&1\\1&5\end{pmatrix}" />、<InlineMath math="2A=\begin{pmatrix}2&0\\4&6\end{pmatrix}" /> となり、どちらも <InlineMath math="M_2(\mathbb{R})" /> に属する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">ベクトル空間でない例</h2>

            <p className="leading-relaxed">
                和やスカラー倍の結果が集合からはみ出してしまう場合は、ベクトル空間になりません。まず、自然数の組 <InlineMath math="\mathbb{N}^2" /> を考えてみましょう。
            </p>

            <ContentBox type="example" title="Example 1.2-5 （自然数の組）">
                <p><InlineMath math="\mathbb{N}^2" /> の元 <InlineMath math="(1,1)" /> に対し、<InlineMath math="(1,1)+\boldsymbol{w}=(0,0)" /> となる <InlineMath math="\boldsymbol{w}" /> は <InlineMath math="(-1,-1)" /> であるが、これは <InlineMath math="\mathbb{N}^2" /> に属さない。また <InlineMath math="(-1)\cdot(1,1)=(-1,-1)\notin\mathbb{N}^2" /> であり、スカラー倍についても閉じていない。よって <InlineMath math="\mathbb{N}^2" /> はベクトル空間ではない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-6 （ちょうど2次の多項式全体）">
                <p>ちょうど2次の多項式全体の集合を考える。<InlineMath math="p(x)=x^2+x" /> と <InlineMath math="q(x)=-x^2+1" /> はともにこの集合に属するが、和 <InlineMath math="p(x)+q(x)=x+1" /> は1次式であり、集合に属さない。和について閉じていないので、ベクトル空間ではない。</p>
            </ContentBox>

            <p className="leading-relaxed">
                ここまでの例は、和とスカラー倍の結果が集合の外へはみ出さないからこそベクトル空間になっていました。この見方を、反例の判断に使う形で補足しておきます。
            </p>

            <ContentBox type="remark" title="反例の見方">
                <p>和やスカラー倍が定義できていても、公理を1つでも満たさなければベクトル空間ではありません。零ベクトルを含まない集合や、和・スカラー倍について閉じていない集合は典型的な反例です。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                この節では「ベクトル空間の例」を学びました。大切な点を次に整理します。続く §1.3 では「部分空間の定義と判定」に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>数ベクトル空間（<InlineMath math="\mathbb{R}^n" />）だけでなく、多項式空間、関数空間、行列空間なども、同じ和・スカラー倍の公理を満たすためベクトル空間の仲間である（Example 1.2-1〜1.2-4）。</li>
                    <li>「和やスカラー倍の結果が自分たちの仲間（集合）からはみ出してしまう」場合や、「逆ベクトルが存在しない」場合はベクトル空間にはならない（Remark）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
