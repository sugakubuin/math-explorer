import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig9_4_1 } from '../figures/Figures';

export default function MandelbrotSet() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節では、<InlineMath math="z^2+c" /> のジュリア集合が、パラメータ <InlineMath math="c" /> に応じて、連結か、カントール集合になることを見ました。この2つの場合を分けるパラメータの集合が、マンデルブロ集合です。本節では、その定義とコンパクト性、実軸との交わり、周期的な成分を調べ、全体の構造について知られていることを述べます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">マンデルブロ集合の定義</h2>

            <ContentBox type="definition" title="Definition 9.4-1 (マンデルブロ集合)">
                <p>2次多項式 <InlineMath math="P_c(z) = z^2+c" /> について、臨界点 <InlineMath math="0" /> の軌道が有界であるような <InlineMath math="c\in\mathbb{C}" /> の全体を<b>マンデルブロ集合（Mandelbrot set）</b>といい、<InlineMath math="M" /> で表す。</p>
                <BlockMath math="M = \bigl\{c\in\mathbb{C} : \sup_{n\ge0}|P_c^n(0)|<\infty\bigr\}" />
            </ContentBox>

            <ContentBox type="example" title="Example 9.4-1 (マンデルブロ集合に属する点)">
                <p><InlineMath math="c = 0" /> では軌道が <InlineMath math="0" /> に固定されるので <InlineMath math="c\in M" /> である。<InlineMath math="c = -1" /> では <InlineMath math="0\to-1\to0" /> が周期的なので <InlineMath math="c\in M" /> である。<InlineMath math="c = -2" /> では <InlineMath math="0\to-2\to2\to2\to\cdots" /> で有界なので <InlineMath math="c\in M" /> である。<InlineMath math="c = i" /> では、Example 9.3-2 のとおり、軌道が有界で <InlineMath math="c\in M" /> である。一方、<InlineMath math="c = 1" /> では <InlineMath math="0,1,2,5,26,\ldots" /> と発散するので <InlineMath math="c\notin M" /> である。</p>
            </ContentBox>

            <Figure label="Figure 9.4-1" caption={<>マンデルブロ集合と、その上の点。</>}>
                <Fig9_4_1 />
            </Figure>

            <p className="leading-relaxed">前節の二分法により、<InlineMath math="c\in M" /> であることと、<InlineMath math="J(P_c)" /> が連結であることは、同値です（Theorem 9.3-2）。まず、<InlineMath math="M" /> の位相的な性質を調べます。</p>

            <ContentBox type="proposition" title="Proposition 9.4-1 (マンデルブロ集合のコンパクト性)">
                <p><InlineMath math="M" /> は、<InlineMath math="\{|c|\le2\}" /> に含まれるコンパクト集合で、次の形に書ける。</p>
                <BlockMath math="M = \bigcap_{n\ge1}\bigl\{c : |P_c^n(0)|\le2\bigr\}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>まず、<InlineMath math="r>\max(2,|c|)" /> のとき、<InlineMath math="|z| = r" /> ならば、<InlineMath math="|P_c(z)|\ge r^2-|c|>r^2-r = r(r-1)" /> で、<InlineMath math="r-1>1" /> なので、<InlineMath math="|P_c(z)|>r" /> である。同様に <InlineMath math="|P_c^n(z)|" /> は単調に増加し、各段階の比が <InlineMath math="r-1>1" /> 以上なので、<InlineMath math="\to\infty" /> である。つまり、<InlineMath math="|z|>\max(2,|c|)" /> ならば、軌道は発散する。</p>
                <p>これから、集合の等式を示す。<InlineMath math="c\in M" /> とする。<InlineMath math="|c|>2" /> は、Proposition 9.3-4 により <InlineMath math="c\notin M" /> なので、<InlineMath math="|c|\le2" /> である。ある <InlineMath math="n" /> で <InlineMath math="|P_c^n(0)|>2\ge|c|" /> なら、上の主張により発散して <InlineMath math="c\notin M" /> となるので、すべての <InlineMath math="n" /> で <InlineMath math="|P_c^n(0)|\le2" /> である。逆に、すべての <InlineMath math="n\ge1" /> で <InlineMath math="|P_c^n(0)|\le2" /> なら、軌道は有界で <InlineMath math="c\in M" /> である。この集合は、連続関数 <InlineMath math="c\mapsto P_c^n(0)" />（<InlineMath math="c" /> の多項式）による閉集合の逆像の共通部分なので閉で、<InlineMath math="n = 1" /> の条件 <InlineMath math="|c|\le2" /> で有界である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">実軸との交わりと周期成分</h2>

            <ContentBox type="proposition" title="Proposition 9.4-2 (実軸との交わり)">
                <p>マンデルブロ集合と実軸の共通部分は、次の閉区間である。</p>
                <BlockMath math="M\cap\mathbb{R} = \Bigl[-2,\ \frac14\Bigr]" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="c<-2" /> は Proposition 9.3-4 により <InlineMath math="c\notin M" /> である。<InlineMath math="c>1/4" /> では、すべての実数 <InlineMath math="x" /> について <InlineMath math="P_c(x)-x = x^2-x+c = (x-1/2)^2+c-1/4\ge c-1/4>0" /> なので、<InlineMath math="P_c^n(0)" /> は、1ステップごとに <InlineMath math="c-1/4" /> 以上増加し、発散する。したがって、<InlineMath math="c\notin M" /> である。</p>
                <p><InlineMath math="-2\le c\le1/4" /> とする。<InlineMath math="\beta = (1+\sqrt{1-4c})/2" /> は、<InlineMath math="P_c" /> の実の不動点で、<InlineMath math="\beta^2+c = \beta" /> を満たす。<InlineMath math="c\ge-2" /> から、<InlineMath math="\beta\le2" /> で、<InlineMath math="-c = \beta^2-\beta\le\beta" /> である。区間 <InlineMath math="[-\beta,\beta]" /> では、<InlineMath math="P_c(x) = x^2+c\in[c,\beta^2+c] = [c,\beta]" /> で、<InlineMath math="c\ge-\beta" /> なので、<InlineMath math="P_c([-\beta,\beta])\subset[-\beta,\beta]" /> である。<InlineMath math="0\in[-\beta,\beta]" /> なので、軌道は有界で、<InlineMath math="c\in M" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、<InlineMath math="P_c" /> が吸引的な不動点、または吸引的な周期2の軌道をもつパラメータの範囲を調べます。</p>

            <ContentBox type="proposition" title="Proposition 9.4-3 (周期1と周期2の成分)">
                <p>(1) <InlineMath math="P_c" /> が、乗数 <InlineMath math="\lambda" /> の不動点をもつための必要十分条件は、次で与えられる。</p>
                <BlockMath math="c = \frac\lambda2-\frac{\lambda^2}{4}" />
                <p>したがって、吸引的な不動点をもつ <InlineMath math="c" /> の集合は、<InlineMath math="|\lambda|<1" /> に対応する、心臓形の領域である。</p>
                <p>(2) <InlineMath math="P_c" /> が、吸引的な周期2のサイクルをもつための必要十分条件は、次である。</p>
                <BlockMath math="|c+1|<\frac14" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 不動点 <InlineMath math="p" /> は <InlineMath math="p^2-p+c = 0" /> を満たし、乗数は <InlineMath math="\lambda = P_c'(p) = 2p" /> である。したがって <InlineMath math="p = \lambda/2" /> で、<InlineMath math="c = p-p^2 = \lambda/2-\lambda^2/4" /> である。逆に、この <InlineMath math="c" /> に対し、<InlineMath math="p = \lambda/2" /> が不動点となり、乗数が <InlineMath math="\lambda" /> である。</p>
                <p>(2) 直接計算で、<InlineMath math="P_c^2(z)-z = (z^2-z+c)(z^2+z+c+1)" /> が成り立つ。周期2の点は、<InlineMath math="z^2+z+c+1 = 0" /> の2根 <InlineMath math="z_1,z_2" /> で、<InlineMath math="z_1z_2 = c+1" /> である。サイクルの乗数は、<InlineMath math="P_c'(z_1)P_c'(z_2) = 4z_1z_2 = 4(c+1)" /> で、吸引的であることは <InlineMath math="|4(c+1)|<1" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">成分の大きさを具体的に求めます。</p>

            <ContentBox type="example" title="Example 9.4-2 (成分の大きさ)">
                <p>(1) で <InlineMath math="\lambda = 1" /> とおくと <InlineMath math="c = 1/4" />、<InlineMath math="\lambda = -1" /> とおくと <InlineMath math="c = -3/4" /> で、心臓形の領域は、実軸上で <InlineMath math="(-3/4,1/4)" /> を占める。(2) の円板は、実軸上で <InlineMath math="(-5/4,-3/4)" /> を占め、心臓形に点 <InlineMath math="c = -3/4" /> で接する。<InlineMath math="c = -1" />（円板の中心）では、サイクルの乗数が <InlineMath math="0" /> で、超吸引的である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">全体の構造</h2>
            <p className="leading-relaxed">マンデルブロ集合は、これらの周期的な成分に、細かい構造が無限に付着した形をしています。全体の位相的な構造について、次が知られています。</p>

            <ContentBox type="theorem" title="Theorem 9.4-1 (ドゥアディ＝ハバードの定理)">
                <p>マンデルブロ集合 <InlineMath math="M" /> は連結で、補集合 <InlineMath math="\hat{\mathbb{C}}\setminus M" /> は単連結である。さらに、次の写像は、等角写像である。</p>
                <BlockMath math="\Phi:\hat{\mathbb{C}}\setminus M\to\hat{\mathbb{C}}\setminus\overline{\mathbb{D}},\qquad\Phi(c) = \phi_c(c)" />
                <p>ここで <InlineMath math="\phi_c" /> は、<InlineMath math="P_c" /> のボエッチャー座標で、<InlineMath math="\overline{\mathbb{D}}" /> は閉単位円板である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof (概略)">
                <p><InlineMath math="c\notin M" /> では、臨界値 <InlineMath math="c" /> が、ボエッチャー座標の定義域に入り、<InlineMath math="\Phi(c) = \phi_c(c)" /> が定義される。<InlineMath math="\Phi" /> は、<InlineMath math="c\to\infty" /> で <InlineMath math="c+O(1/c)" /> の形に振る舞い、<InlineMath math="c" /> について正則である。<InlineMath math="\Phi" /> が全単射であることは、各 <InlineMath math="c" /> に対し、ジュリア集合の外部の座標を比べる議論による。<InlineMath math="\hat{\mathbb{C}}\setminus M" /> が単連結であることから、<InlineMath math="M" /> は連結である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">マンデルブロ集合の構造について、知られていることを補足します。</p>

            <ContentBox type="remark" title="マンデルブロ集合に関する未解決問題と性質">
                <p>マンデルブロ集合の境界の次元は、柴山の結果により <InlineMath math="2" /> であることが知られています。また、MLC 予想（マンデルブロ集合は局所連結である）は、未解決です。この予想が成り立てば、マンデルブロ集合の構造が、単位円板上の組合せ的な模型（ラミネーション）で完全に記述されることになります。実の力学系で見たフェイゲンバウム定数（周期倍分岐の収束比）は、マンデルブロ集合の実軸上の構造の中に、自己相似性として現れます。このように、複素力学系の分岐の全体像が、1つの集合に集約されています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>マンデルブロ集合は、臨界点の軌道が有界となるパラメータの集合で、<InlineMath math="J(P_c)" /> が連結となる <InlineMath math="c" /> の集合でもある（Definition 9.4-1）。</li>
                    <li><InlineMath math="M" /> はコンパクトで、<InlineMath math="M\cap\mathbb{R} = [-2,1/4]" /> である（Proposition 9.4-1、Proposition 9.4-2）。</li>
                    <li>周期1の成分は心臓形、周期2の成分は中心 <InlineMath math="-1" />、半径 <InlineMath math="1/4" /> の円板である。<InlineMath math="M" /> は連結である（Proposition 9.4-3、Theorem 9.4-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
