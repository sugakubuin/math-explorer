import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ExtremePointsAndMinkowskiWeyl() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">三角形は、3つの頂点の凸包です。一般の凸集合でも、「これ以上分解できない点」から全体を復元できるでしょうか。また多面体は、不等式による表示と、頂点と方向による表示の両方をもちます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">集合を小さな情報で表せれば、理論にも計算にも役立ちます。端点は、他の2点の中点としては書けない点です。つまり、それ以上分解できない、集合の角にあたる点です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">端点と面</h2>

            <ContentBox type="definition" title="Definition 2.4-1 (端点・面)">
                <p>凸集合 <InlineMath math="C" /> の点 <InlineMath math="x" /> が、<InlineMath math="x = (y+z)/2" />、<InlineMath math="y, z \in C" /> ならば <InlineMath math="y = z = x" /> を満たすとき、<InlineMath math="x" /> を<b>端点（extreme point）</b>という。凸部分集合 <InlineMath math="F \subset C" /> が、「<InlineMath math="C" /> の2点を結ぶ開線分が <InlineMath math="F" /> と交われば、その2点は <InlineMath math="F" /> に属する」を満たすとき、<InlineMath math="F" /> を <InlineMath math="C" /> の<b>面（face）</b>という。端点の全体を <InlineMath math="\mathrm{ext}\,C" /> と書く。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.4-1 (正方形と円板)">
                <p>正方形の端点は4つの頂点で、面は、空集合、頂点、辺、正方形全体である。閉円板の端点は円周上のすべての点である。開円板や半空間には端点がない。</p>
            </ContentBox>
            <p className="leading-relaxed">支持超平面で切り取った部分は面になります。実際、<InlineMath math="C" /> 上で <InlineMath math="\langle a, y\rangle \le \beta" /> のとき、<InlineMath math="F = C \cap \{\langle a, y\rangle = \beta\}" /> の点が開線分の内部にあれば、両端でも等号が必要です。また、面の端点はもとの集合の端点です。</p>

            <ContentBox type="theorem" title="Theorem 2.4-1 (ミンコフスキーの定理)">
                <p>コンパクト凸集合 <InlineMath math="C" /> は、その端点の凸包に一致する。</p>
                <BlockMath math="C = \mathrm{conv}(\mathrm{ext}\,C)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\dim C" /> に関する帰納法で示す。次元が <InlineMath math="0" /> ならば明らかである。<InlineMath math="x \in C \setminus \mathrm{ri}\,C" /> とする。<InlineMath math="\mathrm{aff}\,C" /> の中で Corollary 2.2-2 を使うと、<InlineMath math="x" /> を通り <InlineMath math="C" /> を含まない支持超平面がある。それで切り取った面は、次元の低いコンパクト凸集合である。帰納法の仮定より、<InlineMath math="x" /> はその面の端点、したがって <InlineMath math="C" /> の端点の凸結合である。</p>
                <p>次に <InlineMath math="x \in \mathrm{ri}\,C" /> とする。<InlineMath math="x" /> を通り <InlineMath math="\mathrm{aff}\,C" /> に含まれる直線は、<InlineMath math="C" /> と線分で交わる。その両端は <InlineMath math="\mathrm{ri}\,C" /> に属さないので、前半より端点の凸包に属する。よって <InlineMath math="x" /> も属する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の仮定のうち、コンパクト性は欠かせません。半平面には端点がなく、開いた円板にも端点がありません。有界でない集合では、点のほかに、伸びていく方向の情報が必要になります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">多面体の端点</h2>
            <p className="leading-relaxed">多面体では、端点は有限個です。点 <InlineMath math="x" /> で等号が成り立つ制約を、有効な制約といいます。</p>

            <ContentBox type="proposition" title="Proposition 2.4-1 (多面体の端点の判定)">
                <p><InlineMath math="P = \{x \mid \langle a_i, x\rangle \le b_i\ (i \le m)\}" /> の点 <InlineMath math="x" /> が端点であることは、有効な制約の <InlineMath math="a_i" /> が <InlineMath math="\mathbb{R}^n" /> を張ることと同値である。とくに端点は有限個である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有効な <InlineMath math="a_i" /> が <InlineMath math="\mathbb{R}^n" /> を張らないとする。それらすべてに直交する <InlineMath math="d \ne 0" /> があり、小さい <InlineMath math="\varepsilon > 0" /> で <InlineMath math="x \pm \varepsilon d \in P" /> となるので、<InlineMath math="x" /> は端点でない。逆に張るとする。<InlineMath math="x = (y+z)/2" />、<InlineMath math="y, z \in P" /> ならば、有効な <InlineMath math="i" /> で <InlineMath math="\langle a_i, y\rangle = \langle a_i, z\rangle = b_i" /> となる。<InlineMath math="\langle a_i, y - x\rangle = 0" /> より <InlineMath math="y = x" /> である。端点は、有効な制約が定める連立方程式のただ1つの解なので、制約の選び方の数以下である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法で、確率単体の端点を決定します。</p>

            <ContentBox type="example" title="Example 2.4-2 (単体の端点)">
                <p>確率単体 <InlineMath math="\Delta_n" /> の端点は、単位ベクトル <InlineMath math="e_1, \ldots, e_n" /> である。端点では、<InlineMath math="\displaystyle \sum x_i = 1" /> と合わせて <InlineMath math="n" /> 個の1次独立な制約が有効になる必要があり、<InlineMath math="n-1" /> 個の成分が <InlineMath math="0" /> になるからである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">単体の端点が単位ベクトルであることは、確率分布の言葉では、1つの事象に確率が集中した分布が最も基本的だという意味です。どの分布も、それらの混合として表されます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ミンコフスキー＝ワイルの定理</h2>
            <p className="leading-relaxed">多面体は不等式で定義しました。点と方向で生成する表示と同値であることを示します。鍵は、変数を1つずつ消去する方法です。</p>

            <ContentBox type="lemma" title="Lemma 2.4-1 (フーリエ＝モツキンの消去法)">
                <p>多面体の、座標を落とす射影による像は多面体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>変数 <InlineMath math="(x, t) \in \mathbb{R}^k \times \mathbb{R}" /> の不等式系から <InlineMath math="t" /> を消去できればよい。不等式を <InlineMath math="t" /> の係数の符号で分け、<InlineMath math="t \le u_i(x)" />、<InlineMath math="t \ge l_j(x)" />、<InlineMath math="t" /> を含まないもの、の形にする（<InlineMath math="u_i, l_j" /> は1次式）。ある <InlineMath math="t" /> がすべてを満たすことは、<InlineMath math="t" /> を含まない不等式と、すべての組の <InlineMath math="l_j(x) \le u_i(x)" /> が成り立つことと同値である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次の定理で、2つの表示が一致します。</p>

            <ContentBox type="theorem" title="Theorem 2.4-2 (ミンコフスキー＝ワイルの定理)">
                <p>集合 <InlineMath math="P \subset \mathbb{R}^n" /> について、次は同値である。</p>
                <p>(1) <InlineMath math="P" /> は多面体である。</p>
                <p>(2) 有限集合 <InlineMath math="V, R" /> により、次のように書ける。</p>
                <BlockMath math="P = \mathrm{conv}\,V + \mathrm{cone}\,R" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(2)<InlineMath math="\Rightarrow" />(1): <InlineMath math="\displaystyle x = \sum\lambda_i v_i + \sum\mu_j r_j" />、<InlineMath math="\lambda, \mu \ge 0" />、<InlineMath math="\displaystyle \sum\lambda_i = 1" /> は、<InlineMath math="(x, \lambda, \mu)" /> の多面体を定める。<InlineMath math="P" /> はその射影なので、Lemma 2.4-1 より多面体である。とくに有限生成錐は多面体である。</p>
                <p>(1)<InlineMath math="\Rightarrow" />(2): <InlineMath math="P = \{x \mid Ax \le b\}" /> に対し、錐 <InlineMath math="L = \{(x, t) \mid Ax - tb \le 0,\ t \ge 0\}" /> を考える。<InlineMath math="L" /> は <InlineMath math="Bz \le 0" /> の形で、<InlineMath math="B" /> の行の凸錐包を <InlineMath math="M" /> とすると <InlineMath math="L = M^\circ" /> である。<InlineMath math="M" /> は前半より多面体であり、錐なので右辺を <InlineMath math="0" /> にできて <InlineMath math="M = \{w \mid Cw \le 0\}" /> と書ける。<InlineMath math="C" /> の行の凸錐包を <InlineMath math="N" /> とすると <InlineMath math="M = N^\circ" /> である。Theorem 2.2-3 と Lemma 2.3-1 より <InlineMath math="L = N^{\circ\circ} = N" /> なので、<InlineMath math="L" /> は有限生成である。生成元を第 <InlineMath math="n+1" /> 成分が <InlineMath math="1" /> か <InlineMath math="0" /> になるように正規化し、<InlineMath math="t = 1" /> の切り口を見れば、(2) の表示を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">有界な場合は、方向の部分が不要になります。</p>

            <ContentBox type="corollary" title="Corollary 2.4-1 (有界な多面体)">
                <p>有界な多面体は、有限個の端点の凸包である。逆に有限個の点の凸包は多面体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有界な多面体はコンパクト凸集合なので、Theorem 2.4-1 と Proposition 2.4-1 より、有限個の端点の凸包である。逆は Theorem 2.4-2 で <InlineMath math="R = \emptyset" /> とした場合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="線形計画は頂点を調べればよい">
                <p>コンパクトな多面体上の1次関数は、Corollary 2.4-1 より、どこかの端点で最大になります。シンプレックス法は、この端点を辺に沿ってたどるアルゴリズムです。有界でない多面体では、<InlineMath math="\mathrm{cone}\,R" /> の部分が「無限に伸びる方向」を表します。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.4 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>コンパクト凸集合は、端点の凸包である（Theorem 2.4-1）。</li>
                    <li>多面体の端点は、有効な制約が全空間を張る点で、有限個である（Proposition 2.4-1）。</li>
                    <li>多面体は、有限個の点の凸包と有限生成錐の和として表せる集合である（Theorem 2.4-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
