import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig5_2_1 } from '../figures/Figures';

export default function Bezout() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">直線と放物線は 2 点で交わることも、1 点で接することも、交わらないこともあります。しかし、接する点を 2 回と数え、座標を代数閉体にとり、無限遠の点も含めれば、答えはいつも <InlineMath math="2" /> になります。</p>

            <p className="leading-relaxed">このように、重なり具合も込めて数えると、2 つの平面曲線の交点の数は次数の積になります。これがベズーの定理です。射影平面で考えることが本質的です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交点数</h2>

            <p className="leading-relaxed">以下では <InlineMath math="F" />、<InlineMath math="G" /> を次数 <InlineMath math="m, n \geq 1" /> の斉次多項式で、共通の既約因子をもたないものとします。共通の因子があると、交点が無限個になって数えられません。</p>

            <p className="leading-relaxed">重なり具合は、交点の局所環を 2 つの方程式で割った環の大きさで測ります。この環は、交わり方が複雑なほど大きくなります。</p>

            <ContentBox type="definition" title="Definition 5.2-1 (局所交点数)">
                <p><InlineMath math="P \in \mathbb{P}^2" /> を通らない <InlineMath math="1" /> 次式 <InlineMath math="L" /> をとり、<InlineMath math="f = F/L^m" />、<InlineMath math="g = G/L^n" /> とする。次を <InlineMath math="P" /> での<b>局所交点数</b>という。</p>
                <BlockMath math="I_P(F, G) = \dim_k \mathcal{O}_{\mathbb{P}^2, P}/(f, g)" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.2-1 (接触する場合)">
                <p><InlineMath math="y = x^2" /> と <InlineMath math="y = 0" /> の原点では、<InlineMath math="\mathcal{O}/(y - x^2, y) \cong k[x]_{(x)}/(x^2)" /> なので <InlineMath math="I_P = 2" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed"><InlineMath math="L" /> を取り替えると <InlineMath math="f" />、<InlineMath math="g" /> は単元倍されるだけなので、交点数は <InlineMath math="L" /> によりません。定理を述べる前に、交点の総数が有限であることを確かめておきます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-1 (交点の有限性)">
                <p><InlineMath math="V(F, G)" /> は有限集合である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="F" /> の既約因子 <InlineMath math="F_i" /> について、<InlineMath math="F_i" /> は <InlineMath math="G" /> を割らないので、<InlineMath math="V(F_i) \cap V(G)" /> は曲線 <InlineMath math="V(F_i)" /> の真の閉部分集合である（Theorem 3.2-1）。Proposition 5.1-1 により有限である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">有限個の交点は、うまく選んだ直線を避けることができます。その直線を無限遠直線にすれば、すべての交点がアフィン平面の中に入ります。このとき、次数付き環の側でも都合のよい性質が成り立ちます。</p>

            <ContentBox type="lemma" title="Lemma 5.2-2 (無限遠直線の非零因子性)">
                <p><InlineMath math="S = k[X, Y, Z]" /> とし、直線 <InlineMath math="Z = 0" /> が <InlineMath math="V(F, G)" /> と交わらないとする。このとき <InlineMath math="Z" /> は <InlineMath math="S/(F, G)" /> の非零因子である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="Z H = A F + B G" /> とする。<InlineMath math="Z = 0" /> とおくと <InlineMath math="A_0 F_0 + B_0 G_0 = 0" /> である。<InlineMath math="F_0 = F(X, Y, 0)" /> と <InlineMath math="G_0" /> に共通の 1 次因子があれば <InlineMath math="Z = 0" /> 上に共通零点ができるので、互いに素である。また <InlineMath math="F_0 \neq 0" /> である。よって <InlineMath math="F_0" /> は <InlineMath math="B_0" /> を割り、<InlineMath math="B_0 = C F_0" />、<InlineMath math="A_0 = - C G_0" /> となる。<InlineMath math="A' = A + C G" />、<InlineMath math="B' = B - C F" /> は <InlineMath math="A' F + B' G = Z H" /> を満たし、<InlineMath math="Z = 0" /> で <InlineMath math="0" /> なので <InlineMath math="A' = Z A_1" />、<InlineMath math="B' = Z B_1" /> である。よって <InlineMath math="H = A_1 F + B_1 G" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">この補題により、射影の世界の次元の数え上げと、アフィンの世界の局所環の計算がつながります。証明は 2 段階です。まず全体の次元が <InlineMath math="m n" /> になることを次数付き環で数え、次にそれを各交点の寄与に分けます。</p>

            <ContentBox type="theorem" title="Theorem 5.2-1 (ベズーの定理)">
                <p>次が成り立つ。</p>
                <BlockMath math="\sum_{P \in \mathbb{P}^2} I_P(F, G) = m n" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="k" /> は無限体なので、射影変換により <InlineMath math="Z = 0" /> が交点を通らないとできる。<InlineMath math="F" />、<InlineMath math="G" /> は互いに素なので、次は完全列である。</p>
                <BlockMath math="\begin{aligned} 0 &\to S(-m-n) \\ &\to S(-m) \oplus S(-n) \\ &\to S \to S/(F, G) \to 0 \end{aligned}" />
                <p className="mt-2">次数 <InlineMath math="d \geq m + n" /> の次元を比べると、<InlineMath math="\dim_k (S/(F, G))_d = m n" /> である。</p>
                <p className="mt-2"><InlineMath math="R = k[x, y]/(f, g)" />（<InlineMath math="f = F(x, y, 1)" />）とし、<InlineMath math="H \mapsto H(x, y, 1)" /> を考える。<InlineMath math="Z" /> が非零因子なので <InlineMath math="(S/(F, G))_d \to R" /> は単射で、<InlineMath math="Z" /> 倍は次数 <InlineMath math="d" /> と <InlineMath math="d+1" /> の間の同型である。任意の <InlineMath math="R" /> の元は大きい次数の像に入るので、<InlineMath math="\dim_k R = m n" /> である。</p>
                <p className="mt-2"><InlineMath math="R" /> はアルティン環で、局所環の直積に分かれる（4-12 可換環論 の Theorem 1.4-3）。極大イデアルは交点 <InlineMath math="P" /> に対応し、局所成分は <InlineMath math="\mathcal{O}_P/(f, g)" /> である。次元を足して定理を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">定理は、交点を具体的に求めなくても総数がわかる点に強みがあります。ここでは、実際に交点を求めて数が合うことを確かめます。</p>

            <ContentBox type="example" title="Example 5.2-2 (円錐曲線の交点)">
                <p><InlineMath math="x^2 + y^2 = 1" /> と <InlineMath math="x^2 + 4 y^2 = 2" />（標数が <InlineMath math="2" />、<InlineMath math="3" /> でない）の交点は、<InlineMath math="x^2 = 2/3" />、<InlineMath math="y^2 = 1/3" /> の <InlineMath math="4" /> 点である。各点で <InlineMath math="I_P = 1" /> で、和は <InlineMath math="2 \cdot 2 = 4" /> である。</p>
            </ContentBox>

            <Figure label="Figure 5.2-1" caption={<>2 つの円錐曲線 <InlineMath math="x^2 + y^2 = 1" /> と <InlineMath math="x^2 + 4y^2 = 2" /> は 4 点で交わる。</>}>
                <Fig5_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">交点数の性質と応用</h2>

            <p className="leading-relaxed">総数がわかったので、次は個々の点の交点数です。最も普通の交わり方は、2 本の曲線が異なる方向で横切る場合で、このとき交点数は <InlineMath math="1" /> です。微分を使った条件で判定できます。</p>

            <ContentBox type="proposition" title="Proposition 5.2-1 (横断交叉の判定)">
                <p><InlineMath math="f(P) = g(P) = 0" /> とする。次の 2 つは同値である。</p>
                <p className="mt-2">(1) <InlineMath math="I_P(f, g) = 1" />。</p>
                <p className="mt-2">(2) <InlineMath math="\nabla f(P)" /> と <InlineMath math="\nabla g(P)" /> は線形独立である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="I_P = 1" /> は <InlineMath math="(f, g) \mathcal{O}_P = \mathfrak{m}" /> と同じである。中山の補題により、これは <InlineMath math="f" />、<InlineMath math="g" /> の像が <InlineMath math="\mathfrak{m}/\mathfrak{m}^2" />（<InlineMath math="2" /> 次元）を張ること、すなわち 1 次の部分が独立であることと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">接線が一致すると、交点数は <InlineMath math="2" /> 以上になります。曲線を少し動かすと、接点が 2 つの交点に分かれると考えれば、自然な数え方です。</p>

            <ContentBox type="example" title="Example 5.2-3 (接する 2 曲線)">
                <p><InlineMath math="y = x^2" /> と <InlineMath math="y = -x^2" /> は原点で接し、<InlineMath math="\mathcal{O}/(y - x^2, y + x^2) = \mathcal{O}/(y, x^2)" /> なので、交点数は <InlineMath math="2" /> である（標数が <InlineMath math="2" /> でない）。</p>
            </ContentBox>

            <p className="leading-relaxed">ベズーの定理は、交点を数えるだけでなく、曲線の形を制限する道具にもなります。特異点は直線との交点数を大きくするので、特異点が多すぎると総数が次数の積を超えてしまいます。</p>

            <ContentBox type="corollary" title="Corollary 5.2-1 (3 次曲線の特異点)">
                <p>既約な平面 3 次曲線の特異点は、高々 <InlineMath math="1" /> 個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>特異点 <InlineMath math="P" />、<InlineMath math="Q" /> があるとし、<InlineMath math="L" /> を <InlineMath math="P" />、<InlineMath math="Q" /> を通る直線とする。<InlineMath math="L" /> は既約な <InlineMath math="3" /> 次式の因子でない。特異点では <InlineMath math="f \in \mathfrak{m}^2" /> なので、<InlineMath math="\mathcal{O}_P/(f, l)" /> は <InlineMath math="\mathcal{O}_P/(\mathfrak{m}^2 + (l))" />（<InlineMath math="2" /> 次元）に全射し、<InlineMath math="I_P \geq 2" /> である。よって交点数の和は <InlineMath math="4" /> 以上で、<InlineMath math="3 \cdot 1 = 3" /> に矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">同じ考え方は、高次の曲線の特異点の個数の評価にも使えます。ただし、既約という仮定を外すと結論は成り立ちません。反例を確認しておきます。</p>

            <ContentBox type="example" title="Example 5.2-4 (可約な 3 次曲線)">
                <p><InlineMath math="V(X Y Z) \subset \mathbb{P}^2" /> は <InlineMath math="3" /> 本の直線の和で、交点の <InlineMath math="3" /> 点が特異点である。上の系には、既約性の仮定が必要である。</p>
            </ContentBox>

            <p className="leading-relaxed">定理が「場合分けなし」で述べられるのは、射影平面と代数閉体、そして重複度の 3 つがそろっているからです。どれか 1 つを欠くとどうなるかを補足します。</p>

            <ContentBox type="remark" title="アフィン平面での失敗">
                <p>平行な 2 直線は、アフィン平面では交わりません。射影平面では無限遠の 1 点で交わります。交点数の定義も、この数え方に合わせています。</p>
            </ContentBox>

            <p className="leading-relaxed">この節では、局所交点数を定義し、ベズーの定理を証明しました。次の節では再び曲線 1 本に戻り、その関数体との関係を調べます。</p>

            <ContentBox type="note" title="§5.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>局所交点数は <InlineMath math="\dim_k \mathcal{O}_P/(f, g)" /> である。</li>
                    <li>共通成分のない次数 <InlineMath math="m" />、<InlineMath math="n" /> の曲線の交点数の和は <InlineMath math="m n" /> である。</li>
                    <li>横断交叉なら交点数は <InlineMath math="1" /> で、特異点では交点数が大きくなる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
