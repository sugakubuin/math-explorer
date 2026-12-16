import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SectionTraceInvariance() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                行列のトレース（対角成分の和）は、<InlineMath math="\mathrm{tr}(P^{-1}AP) = \mathrm{tr}\, A" /> を満たし、基底によらない量です。成分の計算でこれを示すこともできますが、なぜ対角成分の和という特定の組み合わせが不変になるのかは、その計算からは見えにくいです。この節では、§6.1 の同型 <InlineMath math="\mathrm{End}(V) \cong V^* \otimes V" /> と §2.4 の縮約を組み合わせて、トレースを基底を使わずに定義します。不変性は定義から自動的に従います。以下 <InlineMath math="V" /> は <InlineMath math="n" /> 次元とし、<InlineMath math="\Phi" /> は Theorem 6.1-1 の同型とします。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底によらないトレースの定義</h2>

            <p className="leading-relaxed">
                縮約 <InlineMath math="C(\varphi \otimes v) = \varphi(v)" />（Definition 2.4-2）は、線形形式でベクトルを測る操作でした。自己準同型をテンソルとみなしてから縮約すると、スカラーが一つ得られます。
            </p>

            <ContentBox type="definition" title="Definition 6.2-1 (トレース)">
                <p>同型 <InlineMath math="\Phi^{-1} : \mathrm{End}(V) \to V^* \otimes V" /> と縮約 <InlineMath math="C : V^* \otimes V \to K" /> の合成</p>
                <BlockMath math="\mathrm{tr} = C \circ \Phi^{-1} : \mathrm{End}(V) \to K" />
                <p>を<b>トレース（trace）</b>または<b>跡</b>という。すなわち、<InlineMath math="\mathrm{tr}" /> は</p>
                <BlockMath math="\mathrm{tr}\bigl(v \mapsto \varphi(v)\, w\bigr) = \varphi(w)" />
                <p>を満たす線形形式である。基底を用いずに定義されている。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-1 (階数 1 の写像のトレース)">
                <p><InlineMath math="V = \mathbb{R}^2" /> で <InlineMath math="\varphi = e^1 + 2e^2" />、<InlineMath math="w = (1, 2)" /> とし、<InlineMath math="f(x) = \varphi(x)\, w" /> とする。定義より</p>
                <BlockMath math="\mathrm{tr} f = \varphi(w) = 1 + 2 \cdot 2 = 5" />
                <p>である。一方 <InlineMath math="f(e_1) = w = (1, 2)" />、<InlineMath math="f(e_2) = 2w = (2, 4)" /> なので、<InlineMath math="f" /> の表現行列は <InlineMath math="\begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}" />（Example 6.1-2）であり、対角成分の和 <InlineMath math="1 + 4 = 5" /> と一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                基底を選んで計算すると、トレースは表現行列の対角成分の和になります。
            </p>

            <ContentBox type="theorem" title="Theorem 6.2-1 (トレースの計算と基底不変性)">
                <p><InlineMath math="f \in \mathrm{End}(V)" /> の基底 <InlineMath math="e_1, \ldots, e_n" /> に関する表現行列を <InlineMath math="A = (a_{ij})" /> とすると</p>
                <BlockMath math="\mathrm{tr} f = \sum_{i = 1}^{n} e^i(f(e_i)) = \sum_{i = 1}^{n} a_{ii}" />
                <p>が成り立つ。特に、可逆行列 <InlineMath math="P" /> について</p>
                <BlockMath math="\mathrm{tr}(P^{-1} A P) = \mathrm{tr}\, A" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 6.1-1 の証明より <InlineMath math="\displaystyle \Phi^{-1}(f) = \sum_{i, j} a_{ij}\, e^j \otimes e_i" /> であり、縮約すると</p>
                <BlockMath math="\mathrm{tr} f = \sum_{i, j} a_{ij}\, e^j(e_i) = \sum_{i, j} a_{ij}\, \delta^j_i = \sum_i a_{ii}" />
                <p>となる。また <InlineMath math="a_{ii} = e^i(f(e_i))" /> である。<InlineMath math="P^{-1}AP" /> は同じ <InlineMath math="f" /> の別の基底に関する表現行列であり（2-1 線形代数学II §3.5）、<InlineMath math="\mathrm{tr} f" /> は基底によらずに定義されているので、どちらの対角成分の和も <InlineMath math="\mathrm{tr} f" /> に等しい。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                具体的な基底変換で、トレースが変わらないことを検算します。
            </p>

            <ContentBox type="example" title="Example 6.2-2 (基底変換による検算)">
                <p><InlineMath math="A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}" />、<InlineMath math="P = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> とする。<InlineMath math="P^{-1} = \tfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}" /> なので</p>
                <BlockMath math="\begin{aligned} P^{-1}AP &= \tfrac{1}{2}\begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \begin{pmatrix} 4 & 2 \\ 3 & -1 \end{pmatrix} \\ &= \tfrac{1}{2}\begin{pmatrix} 7 & 1 \\ 1 & 3 \end{pmatrix} \end{aligned}" />
                <p>である（<InlineMath math="AP = \begin{pmatrix} 4 & 2 \\ 3 & -1 \end{pmatrix}" />）。成分は大きく変わったが、トレースは <InlineMath math="\tfrac{7 + 3}{2} = 5 = 3 + 2 = \mathrm{tr}\, A" /> で一致する。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トレースの性質</h2>

            <p className="leading-relaxed">
                トレースの最も重要な性質は、写像の順序を入れ替えても値が変わらないことです。テンソルの言葉を使うと、この性質は異なる空間の間の写像についても簡単に示せます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-1 (トレースの性質)">
                <p>(1) <InlineMath math="\mathrm{tr} : \mathrm{End}(V) \to K" /> は線形である。</p>
                <p className="mt-2">(2) 線形写像 <InlineMath math="f : V \to W" />、<InlineMath math="g : W \to V" /> について</p>
                <BlockMath math="\mathrm{tr}(g \circ f) = \mathrm{tr}(f \circ g)" />
                <p>が成り立つ。左辺は <InlineMath math="\mathrm{End}(V)" />、右辺は <InlineMath math="\mathrm{End}(W)" /> のトレースである。</p>
                <p className="mt-2">(3) <InlineMath math="\mathrm{tr}\, \mathrm{id}_V = \dim V" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 線形写像の合成なので線形である。</p>
                <p className="mt-2">(2) 両辺は <InlineMath math="(f, g)" /> について双線形であり、<InlineMath math="\mathrm{Hom}(V, W)" />、<InlineMath math="\mathrm{Hom}(W, V)" /> は階数 <InlineMath math="1" /> の写像で張られる（Theorem 6.1-1）。そこで <InlineMath math="f(x) = \varphi(x)\, w" />、<InlineMath math="g(y) = \psi(y)\, v" />（<InlineMath math="\varphi \in V^*" />、<InlineMath math="w \in W" />、<InlineMath math="\psi \in W^*" />、<InlineMath math="v \in V" />）の場合に示せばよい。</p>
                <BlockMath math="\begin{aligned} (g \circ f)(x) &= \psi(w)\, \varphi(x)\, v, \\ (f \circ g)(y) &= \varphi(v)\, \psi(y)\, w \end{aligned}" />
                <p>なので、Definition 6.2-1 より <InlineMath math="\mathrm{tr}(g \circ f) = \psi(w)\varphi(v)" />、<InlineMath math="\mathrm{tr}(f \circ g) = \varphi(v)\psi(w)" /> であり、一致する。</p>
                <p className="mt-2">(3) Theorem 6.2-1 より <InlineMath math="\displaystyle \mathrm{tr}\, \mathrm{id}_V = \sum_{i = 1}^{n} e^i(e_i) = n" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                (2) は正方行列でない場合にも成り立ちます。<InlineMath math="AB" /> と <InlineMath math="BA" /> の大きさが違っても、トレースは等しくなります。
            </p>

            <ContentBox type="example" title="Example 6.2-3 (大きさの違う行列での確認)">
                <p><InlineMath math="2 \times 3" /> 行列 <InlineMath math="A" /> と <InlineMath math="3 \times 2" /> 行列 <InlineMath math="B" /> を</p>
                <BlockMath math="A = \begin{pmatrix} 1 & 2 & 0 \\ 0 & 1 & 3 \end{pmatrix}, \qquad B = \begin{pmatrix} 1 & 0 \\ 2 & 1 \\ 0 & 1 \end{pmatrix}" />
                <p>とすると</p>
                <BlockMath math="AB = \begin{pmatrix} 5 & 2 \\ 2 & 4 \end{pmatrix}, \qquad BA = \begin{pmatrix} 1 & 2 & 0 \\ 2 & 5 & 3 \\ 0 & 1 & 3 \end{pmatrix}" />
                <p>である。<InlineMath math="\mathrm{tr}(AB) = 5 + 4 = 9" />、<InlineMath math="\mathrm{tr}(BA) = 1 + 5 + 3 = 9" /> で一致する。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 6.2-4 (巡回でない入れ替えの反例)">
                <p>Proposition 6.2-1 (2) を繰り返し使うと <InlineMath math="\mathrm{tr}(ABC) = \mathrm{tr}(CAB) = \mathrm{tr}(BCA)" />（巡回置換）が成り立つ。しかし、巡回的でない入れ替えでは値が変わりうる。<InlineMath math="A = E_{12}" />、<InlineMath math="B = E_{21}" />、<InlineMath math="C = E_{11}" />（<InlineMath math="2" /> 次の行列単位）とすると</p>
                <BlockMath math="\begin{aligned} ABC &= E_{11} E_{11} = E_{11}, \\ BAC &= E_{22} E_{11} = 0 \end{aligned}" />
                <p>なので <InlineMath math="\mathrm{tr}(ABC) = 1" />、<InlineMath math="\mathrm{tr}(BAC) = 0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">トレースと固有値</h2>

            <p className="leading-relaxed">
                トレースと行列式は、どちらも固有多項式の係数として現れます。
            </p>

            <ContentBox type="proposition" title="Proposition 6.2-2 (固有多項式の係数)">
                <p><InlineMath math="f \in \mathrm{End}(V)" /> の表現行列を <InlineMath math="A" /> とすると、固有多項式は</p>
                <BlockMath math="\begin{aligned} &\det(xE - A) \\ &\quad = x^n - (\mathrm{tr} f)\, x^{n - 1} + \cdots + (-1)^n \det f \end{aligned}" />
                <p>の形である。特に <InlineMath math="K = \mathbb{C}" /> なら、<InlineMath math="\mathrm{tr} f" /> は重複を込めた固有値の和、<InlineMath math="\det f" /> は固有値の積である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="xE - A" /> の <InlineMath math="(i, j)" /> 成分を <InlineMath math="b_{ij}" /> とし、ライプニッツの公式（Theorem 4.3-2）で</p>
                <BlockMath math="\det(xE - A) = \sum_{\sigma \in S_n} \mathrm{sgn}(\sigma) \prod_{j} b_{\sigma(j) j}" />
                <p>と展開する。<InlineMath math="x" /> を含むのは対角成分 <InlineMath math="b_{jj} = x - a_{jj}" /> だけである。<InlineMath math="\sigma \neq \mathrm{id}" /> なら <InlineMath math="\sigma(j) \neq j" /> となる <InlineMath math="j" /> が少なくとも <InlineMath math="2" /> つあるので、その項は <InlineMath math="x" /> について高々 <InlineMath math="n - 2" /> 次である。よって <InlineMath math="x^n" /> と <InlineMath math="x^{n - 1}" /> の係数は恒等置換の項 <InlineMath math="\displaystyle \prod_j (x - a_{jj})" /> だけから決まり、それぞれ <InlineMath math="1" /> と <InlineMath math="\displaystyle -\sum_j a_{jj} = -\mathrm{tr} f" /> である。定数項は <InlineMath math="x = 0" /> を代入して <InlineMath math="\det(-A) = (-1)^n \det A" /> である。</p>
                <p className="mt-2"><InlineMath math="K = \mathbb{C}" /> なら、固有多項式は重複を込めた固有値 <InlineMath math="\lambda_1, \ldots, \lambda_n" /> により <InlineMath math="\displaystyle \prod_i (x - \lambda_i)" /> と分解する。展開して係数を比べると <InlineMath math="\displaystyle \mathrm{tr} f = \sum_i \lambda_i" />、<InlineMath math="\displaystyle \det f = \prod_i \lambda_i" /> を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="2" /> 次の対称行列で確かめます。
            </p>

            <ContentBox type="example" title="Example 6.2-5 (固有値との照合)">
                <p><InlineMath math="A = \begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}" /> の固有多項式は</p>
                <BlockMath math="\begin{aligned} \det(xE - A) &= (x - 2)^2 - 1 \\ &= x^2 - 4x + 3 = (x - 1)(x - 3) \end{aligned}" />
                <p>である。固有値は <InlineMath math="1, 3" /> で、和 <InlineMath math="4 = \mathrm{tr}\, A" />、積 <InlineMath math="3 = \det A" /> となり、<InlineMath math="x" /> の係数 <InlineMath math="-4" /> と定数項 <InlineMath math="3" /> に一致する。</p>
            </ContentBox>

            <p className="leading-relaxed">
                トレースは、線形代数の外でもさまざまな場面で中心的な役割を果たします。
            </p>

            <ContentBox type="remark" title="トレースの応用">
                <p>Proposition 6.2-1 (2) より、交換子 <InlineMath math="AB - BA" /> のトレースは常に <InlineMath math="0" /> です。逆に、トレースが <InlineMath math="0" /> の行列は交換子の和として書けることが知られており、その全体 <InlineMath math="\mathfrak{sl}_n" /> は交換子を積とするリー代数の基本的な例です。また、群 <InlineMath math="G" /> の表現 <InlineMath math="\rho : G \to GL(V)" /> に対して <InlineMath math="\chi(g) = \mathrm{tr}\, \rho(g)" /> を<b>指標</b>といいます。トレースは基底によらないので、指標は表現の同型類だけで決まり、表現の分類の強力な道具になります（表現論）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「トレースの不変性」について見てきました。最後に、要点をまとめておきます。次の §6.3 では「縮約（コントラクション）」を扱います。
            </p>

            <ContentBox type="note" title="§6.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>トレースは <InlineMath math="\mathrm{End}(V) \cong V^* \otimes V" /> と縮約の合成として基底によらずに定義され、<InlineMath math="\mathrm{tr}(v \mapsto \varphi(v) w) = \varphi(w)" /> を満たす。</li>
                    <li>基底で計算すると対角成分の和で、<InlineMath math="\mathrm{tr}(P^{-1}AP) = \mathrm{tr}\, A" /> は定義から従う。</li>
                    <li><InlineMath math="\mathrm{tr}(g \circ f) = \mathrm{tr}(f \circ g)" /> は異なる空間の間の写像でも成り立つが、巡回的でない入れ替えでは一般に成り立たない。</li>
                    <li>トレースは固有多項式の <InlineMath math="x^{n - 1}" /> の係数の符号を変えたもので、<InlineMath math="\mathbb{C}" /> 上では固有値の和である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
