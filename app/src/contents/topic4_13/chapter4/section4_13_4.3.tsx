import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SingularPoints() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">滑らかな点では、接空間は図形をよく近似し、その次元は図形の次元と一致します。一致しない点、つまり接空間が大きすぎる点が特異点です。</p>

            <p className="leading-relaxed">定義には、可換環論の正則局所環を使います。この節の目標は、特異点はあったとしてもまばらで、ほとんどの点は滑らかだと示すことです。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">非特異点</h2>

            <ContentBox type="definition" title="Definition 4.3-1 (非特異点)">
                <p>既約な準射影多様体 <InlineMath math="X" /> の点 <InlineMath math="a" /> が、局所環 <InlineMath math="\mathcal{O}_{X,a}" /> が正則局所環となる点であるとき、<b>非特異点</b>（<b>正則点</b>）という。そうでない点を<b>特異点</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 4.3-1 (非特異点と特異点の例)">
                <p>放物線の局所環はすべて DVR なので、すべての点が非特異である。尖点曲線の原点は特異点である。</p>
            </ContentBox>

            <p className="leading-relaxed">正則局所環の条件は、<InlineMath math="\dim T_a X = \dim X" /> です。一般に <InlineMath math="\dim T_a X \geq \dim X" /> が成り立つので（4-12 可換環論 の Corollary 8.2-1）、特異点は接空間の次元が余分に大きい点です。</p>

            <p className="leading-relaxed">接空間はヤコビ行列で計算できたので、非特異かどうかは行列の階数で判定できます。</p>

            <ContentBox type="theorem" title="Theorem 4.3-1 (ヤコビ判定法)">
                <p><InlineMath math="X \subset \mathbb{A}^n" /> を <InlineMath math="d" /> 次元の既約なアフィン代数的集合、<InlineMath math="I(X) = (f_1, \ldots, f_r)" /> とする。<InlineMath math="a \in X" /> が非特異点であることと、次は同値である。</p>
                <BlockMath math="\mathrm{rank} \Big( \frac{\partial f_i}{\partial x_j}(a) \Big) = n - d" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Theorem 4.2-1 により <InlineMath math="\dim T_a X = n - \mathrm{rank}" /> である。<InlineMath math="\dim \mathcal{O}_{X,a} = d" />（Proposition 4.1-1）なので、正則であることは <InlineMath math="n - \mathrm{rank} = d" /> と同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この判定法は、方程式が与えられれば機械的に使えます。偏微分がそろって <InlineMath math="0" /> になる点を探せばよいのです。曲面の特異点を調べてみます。</p>

            <ContentBox type="example" title="Example 4.3-2 (2 次の錐の特異点)">
                <p><InlineMath math="X = V(x y - z^2)" />（標数が <InlineMath math="2" /> でない）では、勾配は <InlineMath math="(y, x, -2 z)" /> で、原点だけで <InlineMath math="0" /> になる。<InlineMath math="\dim X = 2 = 3 - 1" /> なので、原点だけが特異点である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">分離超越基底と非特異点の存在</h2>

            <p className="leading-relaxed">例では特異点は 1 点だけでした。一般に特異点がまばらであることを示すには、非特異点が少なくとも 1 つあることを言う必要があります。</p>

            <p className="leading-relaxed">そのために、関数体を超曲面の形に表します。正の標数では、偏微分がすべて消える心配があります。基礎体が完全体であることを使って、分離的な超越基底を選べることを先に示します。</p>

            <ContentBox type="theorem" title="Theorem 4.3-2 (分離超越基底)">
                <p><InlineMath math="K = k(x_1, \ldots, x_n)" /> の超越次数を <InlineMath math="d" /> とする。<InlineMath math="K" /> が <InlineMath math="k(t_1, \ldots, t_d)" /> 上分離代数的となる <InlineMath math="t_1, \ldots, t_d" /> がある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="n" /> の帰納法を使う。<InlineMath math="n = d" /> なら明らかである。<InlineMath math="n > d" /> では、<InlineMath math="x_1, \ldots, x_d" /> を超越基底とする。<InlineMath math="x_1, \ldots, x_{d+1}" /> の間の既約な関係式 <InlineMath math="f = 0" /> がある。<InlineMath math="f" /> の偏微分がすべて <InlineMath math="0" /> なら、<InlineMath math="f" /> は標数 <InlineMath math="p" /> の <InlineMath math="p" /> 乗の形の変数だけを含み、<InlineMath math="k" /> が完全体なので <InlineMath math="f = g^p" /> となって既約性に反する。そこで <InlineMath math="\partial f/\partial X_i \neq 0" /> とすると、<InlineMath math="x_i" /> は他の <InlineMath math="d" /> 個の元が生成する体の上で分離的である。よって <InlineMath math="K" /> は <InlineMath math="K_i = k(x_j : j \neq i)" /> 上分離的で、帰納法により <InlineMath math="K_i" /> は分離超越基底をもつ。分離性は推移的なので（4-11 体論II の Corollary 2.2-2）、定理が従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">分離超越基底をとれば、残りの拡大は有限次分離拡大なので、原始元定理により 1 つの元で生成されます。つまり関数体は、1 つの方程式で表せます。幾何の言葉では、どんな多様体も超曲面と双有理同値です。</p>

            <ContentBox type="corollary" title="Corollary 4.3-1 (超曲面との双有理同値)">
                <p><InlineMath math="d" /> 次元の既約な多様体は、<InlineMath math="\mathbb{A}^{d+1}" /> のある超曲面と双有理同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="K = k(X)" /> を Theorem 4.3-2 と原始元定理（3-10 体論I の Theorem 2.4-1）により <InlineMath math="K = k(t_1, \ldots, t_d, u)" /> と表す。<InlineMath math="u" /> の最小多項式の分母を払った既約多項式 <InlineMath math="F" /> に対し、<InlineMath math="H = V(F) \subset \mathbb{A}^{d+1}" /> の関数体は <InlineMath math="K" /> である。Theorem 3.4-2 により <InlineMath math="X" /> と <InlineMath math="H" /> は双有理同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">超曲面なら特異点の様子は偏微分で調べられます。ただし、双有理同値は関数体の話なので、点の性質を移すには、実際に同型な開集合が必要です。次の命題がそれを保証します。</p>

            <ContentBox type="proposition" title="Proposition 4.3-1 (双有理と開集合の同型)">
                <p><InlineMath math="X" />、<InlineMath math="Y" /> が双有理同値ならば、空でない開集合 <InlineMath math="U \subset X" />、<InlineMath math="V \subset Y" /> で <InlineMath math="U \cong V" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>互いに逆な有理写像を、射 <InlineMath math="\varphi : U_1 \to Y" />、<InlineMath math="\psi : V_1 \to X" /> で表す。<InlineMath math="\psi \circ \varphi" /> と恒等写像は、<InlineMath math="\varphi^{-1}(V_1)" /> の開集合で一致するので、Lemma 3.4-1 により全体で一致する。<InlineMath math="U = \varphi^{-1}(\psi^{-1}(U_1))" />、<InlineMath math="V = \psi^{-1}(\varphi^{-1}(V_1))" /> とすると、<InlineMath math="\varphi" /> と <InlineMath math="\psi" /> が互いに逆な射 <InlineMath math="U \cong V" /> を与える。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">これで準備がそろいました。超曲面で非特異点を見つけ、同型な開集合を通して元の多様体に移すと、特異点の集合が真の閉部分集合であることがわかります。</p>

            <ContentBox type="theorem" title="Theorem 4.3-3 (特異点集合)">
                <p>既約な準射影多様体 <InlineMath math="X" /> の特異点の全体は、<InlineMath math="X" /> の真の閉部分集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>閉性はアフィン開集合ごとに確かめればよく、特異点は <InlineMath math="n - d" /> 次の小行列式がすべて <InlineMath math="0" /> になる点の集合で閉である（Theorem 4.3-1）。存在：Corollary 4.3-1 の超曲面 <InlineMath math="H = V(F)" /> では、<InlineMath math="u" /> が分離的なので <InlineMath math="\partial F/\partial u \neq 0" /> で、<InlineMath math="u" /> の次数が下がるので <InlineMath math="F" /> の倍数でない。零点定理により <InlineMath math="\partial F/\partial u" /> が消えない点が <InlineMath math="H" /> にあり、非特異点である。非特異点の集合は開で空でないので、Proposition 4.3-1 の開集合と交わり、<InlineMath math="X" /> にも非特異点がある。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">非特異点の集合は空でない開集合なので稠密で、ほとんどの点で滑らかです。なお、標数が正の場合には、偏微分の一部が恒等的に <InlineMath math="0" /> になることがあります。判定には全部の偏微分を使うことが大切です。</p>

            <ContentBox type="example" title="Example 4.3-3 (分離しない超曲面)">
                <p>標数 <InlineMath math="p" /> で <InlineMath math="H = V(x^p - y)" /> は、<InlineMath math="\partial F/\partial y = -1" /> なので非特異である。<InlineMath math="\partial F/\partial x = p x^{p-1} = 0" /> だが、問題ない。</p>
            </ContentBox>

            <p className="leading-relaxed">特異点は少ないとはいえ、多様体の性質を大きく左右します。特異点を調べることは、多様体の分類の重要な部分です。特異点を取り除けるかという問題に触れておきます。</p>

            <ContentBox type="remark" title="特異点の解消">
                <p>標数 <InlineMath math="0" /> では、任意の多様体に対して、非特異な多様体からの双有理な固有射があることが知られています（廣中の定理）。曲線の場合は、次の節と第5章で扱います。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、非特異点を定義し、ヤコビ判定法と、特異点集合が小さいことを示しました。次の節では、非特異より少し弱い「正規」という性質を調べます。</p>

            <ContentBox type="note" title="§4.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>非特異点は、局所環が正則な点で、<InlineMath math="\dim T_a X = \dim X" /> と同値である。</li>
                    <li>アフィンではヤコビ行列の階数が <InlineMath math="n - d" /> である点が非特異点である。</li>
                    <li>特異点の集合は真の閉部分集合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
