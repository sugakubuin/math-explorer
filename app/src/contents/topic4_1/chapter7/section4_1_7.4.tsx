import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function CompleteOrthonormalSystems() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">正規直交系が十分に大きければ、すべてのベクトルはフーリエ級数で復元できます。そのような系を完全正規直交系といいます。本節では完全性の同値条件を示し、三角関数系が完全であることを証明します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">完全性の同値条件</h2>
            <p className="leading-relaxed">これ以上ベクトルを追加できない正規直交系を考えます。</p>

            <ContentBox type="definition" title="Definition 7.4-1 (完全正規直交系)">
                <p>ヒルベルト空間 <InlineMath math="H" /> の正規直交系 <InlineMath math="(e_\lambda)" /> が、すべての <InlineMath math="e_\lambda" /> に直交するベクトルは <InlineMath math="0" /> だけであるという性質をもつとき、<b>完全正規直交系（complete orthonormal system, CONS）</b>、または<b>正規直交基底（orthonormal basis）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 7.4-1 (数列空間の標準基底)">
                <p><InlineMath math="\ell^2" /> の <InlineMath math="(e_n)" /> は完全である。<InlineMath math="y \perp e_n" /> がすべての <InlineMath math="n" /> で成り立てば、<InlineMath math="y_n = 0" /> となる。</p>
            </ContentBox>
            <p className="leading-relaxed">完全性は、展開できること、長さが係数で計算できることと同じです。</p>

            <ContentBox type="theorem" title="Theorem 7.4-1 (完全性の特徴づけ)">
                <p><InlineMath math="(e_k)" /> を <InlineMath math="H" /> の可算な正規直交系とする。次は同値である。</p>
                <p>(1) <InlineMath math="(e_k)" /> は完全である。</p>
                <p>(2) <InlineMath math="(e_k)" /> の張る部分空間は稠密である。</p>
                <p>(3) すべての <InlineMath math="x" /> で</p>
                <BlockMath math="x = \sum_k \langle x, e_k\rangle e_k" />
                <p>である。</p>
                <p>(4) すべての <InlineMath math="x" /> で次の<b>パーセバルの等式（Parseval identity）</b>が成り立つ。</p>
                <BlockMath math="\|x\|^2 = \sum_{k} |\langle x, e_k\rangle|^2" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) と (2) の同値性は Corollary 7.2-1 である。(2) ならば Theorem 7.3-2 の <InlineMath math="E" /> は <InlineMath math="H" /> なので、<InlineMath math="x = P_E x" /> となり (3) を得る。(3) ならば Theorem 6.4-1 より (4) を得る。(4) ならば、すべての <InlineMath math="e_k" /> に直交する <InlineMath math="x" /> は <InlineMath math="\|x\|^2 = 0" /> を満たすので (1) である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">内積も係数で計算できます。</p>

            <ContentBox type="corollary" title="Corollary 7.4-1 (一般化されたパーセバルの等式)">
                <p><InlineMath math="(e_k)" /> が完全ならば、すべての <InlineMath math="x, y" /> で次が成り立つ。</p>
                <BlockMath math="\langle x, y\rangle = \sum_k \langle x, e_k\rangle \overline{\langle y, e_k\rangle}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle y = \sum\langle y,e_k\rangle e_k" /> を <InlineMath math="\langle x, y\rangle" /> に代入し、内積の連続性を使う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">完全正規直交系は、どんなヒルベルト空間にも存在します。</p>

            <ContentBox type="theorem" title="Theorem 7.4-2 (完全正規直交系の存在)">
                <p><InlineMath math="\{0\}" /> でないヒルベルト空間は完全正規直交系をもつ。可分ならば可算なものがとれる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>正規直交な部分集合全体を包含関係で順序づけると、全順序部分集合の合併も正規直交である。ツォルンの補題（2-4 素朴集合論 の Theorem 6.2-1）より極大元があり、極大性は完全性を意味する。可分の場合は、稠密な列から順に1次従属なものを除くと、稠密な部分空間を張る1次独立な列が得られる。Proposition 7.3-1 で直交化すれば、Theorem 7.4-1 (2) より完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これにより、可分なヒルベルト空間は本質的に1つしかないことがわかります。</p>

            <ContentBox type="corollary" title="Corollary 7.4-2 (可分ヒルベルト空間の同型)">
                <p>無限次元の可分ヒルベルト空間は <InlineMath math="\ell^2" /> と等長同型である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可算な完全正規直交系 <InlineMath math="(e_k)" /> をとり、<InlineMath math="Ux = (\langle x,e_k\rangle)_k" /> とする。パーセバルの等式より <InlineMath math="U" /> は線形等長である。<InlineMath math="a \in \ell^2" /> に対し <InlineMath math="\displaystyle x = \sum a_k e_k" /> は収束し（Theorem 6.4-1）、<InlineMath math="Ux = a" /> となるので全射である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">具体的な空間で見ると、次のようになります。</p>

            <ContentBox type="example" title="Example 7.4-2 (二つの顔)">
                <p><InlineMath math="L^2(0,1)" /> と <InlineMath math="\ell^2" /> は、関数の空間と数列の空間で見かけは違うが、ヒルベルト空間としては同型である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">三角関数系の完全性</h2>
            <p className="leading-relaxed">最も重要な例が、フーリエ級数の三角関数系です。完全性の証明には、連続な周期関数が三角多項式で一様近似できることを使います。</p>

            <ContentBox type="lemma" title="Lemma 7.4-1 (三角多項式による一様近似)">
                <p><InlineMath math="f" /> を周期 <InlineMath math="2\pi" /> の連続関数とする。任意の <InlineMath math="\varepsilon > 0" /> に対し、三角多項式 <InlineMath math="p" /> で <InlineMath math="\displaystyle \sup_t |f(t) - p(t)| < \varepsilon" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Q_n(t) = c_n\bigl(\frac{1+\cos t}{2}\bigr)^n" /> とし、<InlineMath math="\displaystyle \frac{1}{2\pi}\int_{-\pi}^{\pi}Q_n = 1" /> となるように <InlineMath math="c_n" /> を定める。<InlineMath math="[0,\pi]" /> で <InlineMath math="\sin t \le 1" /> なので、被積分関数に <InlineMath math="\sin t" /> を掛けると積分は大きくならない。そして</p>
                <BlockMath math="\int_0^{\pi}\Bigl(\frac{1+\cos t}{2}\Bigr)^n \sin t\,dt = \frac{2}{n+1}" />
                <p>より <InlineMath math="c_n \le \pi(n+1)/2" /> である。よって <InlineMath math="\delta > 0" /> に対し、<InlineMath math="\delta \le |t| \le \pi" /> で <InlineMath math="Q_n(t)" /> は一様に <InlineMath math="0" /> に収束する。次の関数は三角多項式である。</p>
                <BlockMath math="p_n(t) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(s)\,Q_n(t-s)\,ds" />
                <p>周期性より <InlineMath math="\displaystyle p_n(t) - f(t) = \frac{1}{2\pi}\int_{-\pi}^{\pi}(f(t-s) - f(t))Q_n(s)\,ds" /> である。<InlineMath math="f" /> の一様連続性から、<InlineMath math="|s| < \delta" /> の部分は <InlineMath math="\varepsilon/2" /> 以下になる。残りの部分は <InlineMath math="n" /> を大きくすれば <InlineMath math="\varepsilon/2" /> 未満になる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを <InlineMath math="L^2" /> の稠密性と組み合わせます。</p>

            <ContentBox type="theorem" title="Theorem 7.4-3 (フーリエ展開)">
                <p><InlineMath math="e_n(t) = e^{int}/\sqrt{2\pi}" />（<InlineMath math="n \in \mathbb{Z}" />）は <InlineMath math="L^2(0,2\pi)" /> の完全正規直交系である。したがって、任意の <InlineMath math="f \in L^2(0,2\pi)" /> は</p>
                <BlockMath math="f = \sum_{n=-\infty}^{\infty} \langle f, e_n\rangle e_n" />
                <p>と <InlineMath math="L^2" /> の意味で展開される。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>コンパクトな台をもつ連続関数は <InlineMath math="L^2(0,2\pi)" /> で稠密である（3-3 測度論 の Theorem 4.5-2）。そのような関数は周期的な連続関数に拡張でき、Lemma 7.4-1 により三角多項式で一様に、したがって <InlineMath math="L^2" /> でも近似できる。よって <InlineMath math="(e_n)" /> の張る空間は稠密で、Theorem 7.4-1 より完全である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">パーセバルの等式は、級数の和の計算にも使えます。</p>

            <ContentBox type="example" title="Example 7.4-3 (バーゼル問題)">
                <p><InlineMath math="f(t) = t" /> を <InlineMath math="(-\pi,\pi)" /> で考える。<InlineMath math="n \ne 0" /> で <InlineMath math="\displaystyle \int_{-\pi}^{\pi} t e^{-int}dt = 2\pi i(-1)^n/n" /> なので <InlineMath math="|\langle f,e_n\rangle|^2 = 2\pi/n^2" /> であり、<InlineMath math="n = 0" /> の係数は <InlineMath math="0" /> である。パーセバルの等式は</p>
                <BlockMath math="\frac{2\pi^3}{3} = 4\pi\sum_{n=1}^\infty \frac{1}{n^2}" />
                <p>となり、<InlineMath math="\displaystyle \sum 1/n^2 = \pi^2/6" /> を得る。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="各点収束との違い">
                <p><InlineMath math="L^2" /> での収束は、各点での収束を意味しません。連続関数でもフーリエ級数が発散する点をもつものがあります（一様有界性原理（Theorem 4.3-1）を使うと存在が示せます）。一方、<InlineMath math="L^2" /> の関数のフーリエ級数がほとんど至る所で収束することは、カールソンが1966年に示した深い定理です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§7.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>完全性は、稠密性、展開可能性、パーセバルの等式と同値である（Theorem 7.4-1）。</li>
                    <li>ヒルベルト空間は完全正規直交系をもち、可分な無限次元のものは <InlineMath math="\ell^2" /> と同型である（Theorem 7.4-2、Corollary 7.4-2）。</li>
                    <li>三角関数系は <InlineMath math="L^2(0,2\pi)" /> で完全である（Theorem 7.4-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
