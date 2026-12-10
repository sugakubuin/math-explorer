import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function SeminormsLocallyConvex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">関数の「各点収束」や「すべての導関数の広義一様収束」は、1つのノルムでは表せません。複数のセミノルムを同時に使うと、これらの収束を扱えます。こうして得られる空間が局所凸空間です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">セミノルムが定める位相</h2>
            <p className="leading-relaxed">セミノルムは、ノルムの条件から「<InlineMath math="p(x) = 0" /> ならば <InlineMath math="x = 0" />」を除いたものでした（1.1 節）。</p>

            <ContentBox type="definition" title="Definition 11.1-1 (セミノルム族が定める位相)">
                <p><InlineMath math="\mathcal{P}" /> をベクトル空間 <InlineMath math="X" /> 上のセミノルムの族とする。有限個の <InlineMath math="p_1, \ldots, p_n \in \mathcal{P}" /> と <InlineMath math="\varepsilon > 0" /> に対して</p>
                <BlockMath math="V = \{x \mid p_i(x) < \varepsilon \ (i = 1,\ldots,n)\}" />
                <p>とおき、集合 <InlineMath math="U" /> の各点 <InlineMath math="x" /> に <InlineMath math="x + V \subset U" /> となる <InlineMath math="V" /> があるとき <InlineMath math="U" /> を開集合と定める。<InlineMath math="p(x) = 0" /> がすべての <InlineMath math="p \in \mathcal{P}" /> で成り立つのが <InlineMath math="x = 0" /> に限るとき、族は<b>分離的（separating）</b>であるという。分離的な族で位相を定めた空間を<b>局所凸空間（locally convex space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-1 (各点収束の位相)">
                <p>集合 <InlineMath math="S" /> 上の関数全体に、セミノルム <InlineMath math="p_s(f) = |f(s)|" />（<InlineMath math="s \in S" />）を与える。この位相での収束は各点収束であり、積位相と一致する。</p>
            </ContentBox>
            <p className="leading-relaxed">和と定数倍が連続になる位相を備えたベクトル空間を、位相ベクトル空間（topological vector space）といいます。いま定めた位相では、和と定数倍が連続になります。<InlineMath math="p(x + y - x_0 - y_0) \le p(x - x_0) + p(y - y_0)" /> のような不等式から確かめられます。収束と分離性は次のように述べられます。</p>

            <ContentBox type="proposition" title="Proposition 11.1-1 (収束とハウスドルフ性)">
                <p>ネット <InlineMath math="(x_\alpha)" /> が <InlineMath math="x" /> に収束することは、すべての <InlineMath math="p \in \mathcal{P}" /> で <InlineMath math="p(x_\alpha - x) \to 0" /> となることと同値である。分離的な族が定める位相はハウスドルフである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>前半は、<InlineMath math="x" /> の近傍の基が <InlineMath math="x + V" /> の形であることから直ちに従う。後半を示す。<InlineMath math="x \ne y" /> ならば <InlineMath math="p(x - y) = 2\delta > 0" /> となる <InlineMath math="p" /> がある。<InlineMath math="p(z - x) < \delta" /> の集合と <InlineMath math="p(z - y) < \delta" /> の集合は、三角不等式より交わらない開集合である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">連続な線形写像は、セミノルムの不等式で特徴づけられます。</p>

            <ContentBox type="theorem" title="Theorem 11.1-1 (連続性の判定)">
                <p><InlineMath math="X, Y" /> の位相がそれぞれ族 <InlineMath math="\mathcal{P}" />、<InlineMath math="\mathcal{Q}" /> で定まるとする。線形写像 <InlineMath math="T : X \to Y" /> が連続であることは、各 <InlineMath math="q \in \mathcal{Q}" /> に対し <InlineMath math="C \ge 0" /> と有限個の <InlineMath math="p_i \in \mathcal{P}" /> があって次が成り立つことと同値である。</p>
                <BlockMath math="q(Tx) \le C\max_i p_i(x)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>不等式があれば、<InlineMath math="0" /> での連続性が成り立ち、線形性から各点で連続である。逆に連続ならば、<InlineMath math="\{q(Tx) < 1\}" /> の逆像は <InlineMath math="0" /> の近傍なので、<InlineMath math="\{p_i(x) < \varepsilon\}" /> の形の集合を含む。<InlineMath math="\displaystyle m(x) = \max_ip_i(x)" /> とする。<InlineMath math="m(x) > 0" /> ならば <InlineMath math="x\,\varepsilon/(2m(x))" /> に適用して <InlineMath math="q(Tx) < 2m(x)/\varepsilon" /> を得る。<InlineMath math="m(x) = 0" /> ならば、すべての <InlineMath math="t > 0" /> で <InlineMath math="q(T(tx)) < 1" /> なので <InlineMath math="q(Tx) = 0" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この判定法を、各点収束の空間に使ってみます。</p>

            <ContentBox type="example" title="Example 11.1-2 (連続な汎関数)">
                <p>Example 11.1-1 の空間では、連続な線形汎関数は有限個の点での値の1次結合 <InlineMath math="\displaystyle f \mapsto \sum c_if(s_i)" /> である。不等式から、<InlineMath math="f(s_i) = 0" /> ならば汎関数が <InlineMath math="0" /> になるためである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">凸近傍系との関係</h2>
            <p className="leading-relaxed">「局所凸」という名は、<InlineMath math="0" /> の凸近傍の基があることに由来します。逆に、凸近傍の基があればセミノルムが作れます。</p>

            <ContentBox type="theorem" title="Theorem 11.1-2 (局所凸性の特徴づけ)">
                <p>位相ベクトル空間 <InlineMath math="X" /> で <InlineMath math="0" /> が凸近傍からなる基をもつならば、<InlineMath math="X" /> の位相は連続セミノルムの族が定める位相に一致する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="U" /> を <InlineMath math="0" /> の凸近傍とする。スカラー倍の連続性より、<InlineMath math="\delta > 0" /> と <InlineMath math="0" /> の近傍 <InlineMath math="W" /> で、<InlineMath math="|\alpha| \le \delta" /> ならば <InlineMath math="\alpha W \subset U" /> となるものがある。<InlineMath math="\displaystyle W_0 = \bigcup_{|\alpha|\le\delta}\alpha W" /> の凸包 <InlineMath math="U_0" /> は <InlineMath math="U" /> に含まれる凸近傍で、<InlineMath math="|\alpha| \le 1" /> ならば <InlineMath math="\alpha U_0 \subset U_0" />（均衡）である。ミンコフスキー汎関数</p>
                <BlockMath math="p(x) = \inf\{t > 0 \mid x \in tU_0\}" />
                <p>は、凸性と均衡性からセミノルムになり、<InlineMath math="\{p < 1\} \subset U_0 \subset \{p \le 1\}" /> を満たす。<InlineMath math="U_0" /> は近傍なので <InlineMath math="p" /> は連続である。このような <InlineMath math="p" /> の全体が定める位相は、もとの位相と同じ近傍の基をもつ。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、局所凸空間の位相が1つのノルムで与えられるのはいつかを調べます。</p>

            <ContentBox type="definition" title="Definition 11.1-2 (有界集合)">
                <p>局所凸空間の部分集合 <InlineMath math="B" /> が、すべての <InlineMath math="p \in \mathcal{P}" /> で <InlineMath math="\displaystyle \sup_{x \in B}p(x) < \infty" /> となるとき<b>有界（bounded）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 11.1-3 (各点有界)">
                <p>Example 11.1-1 の空間の有界集合は、各点で値が有界な関数の集合である。一様に有界である必要はない。</p>
            </ContentBox>
            <p className="leading-relaxed">有界集合の言葉を使うと、ノルム化できる条件が述べられます。</p>

            <ContentBox type="theorem" title="Theorem 11.1-3 (ノルム化可能性)">
                <p>局所凸空間の位相がノルムで定まることは、<InlineMath math="0" /> の有界な近傍が存在することと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ノルム空間では単位球が有界な近傍である。逆に有界な近傍 <InlineMath math="U" /> があるとする。<InlineMath math="U" /> に含まれる基本近傍をとれば、連続セミノルム <InlineMath math="q" />（有限個の <InlineMath math="\max" />）で <InlineMath math="\{q < 1\}" /> が有界となるものがある。有界性より、各 <InlineMath math="p \in \mathcal{P}" /> に <InlineMath math="C_p" /> があって <InlineMath math="p \le C_pq" /> である（<InlineMath math="q(x) < 1" /> で <InlineMath math="p(x) \le C_p" /> から斉次性で従う）。分離性より <InlineMath math="q" /> はノルムであり、<InlineMath math="q" /> の位相は <InlineMath math="\mathcal{P}" /> の位相と一致する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理から、ノルム化できない例が得られます。</p>

            <ContentBox type="example" title="Example 11.1-4 (ノルム化できない空間)">
                <p><InlineMath math="S" /> が無限集合のとき、Example 11.1-1 の空間はノルム化できない。どの基本近傍も有限個の点の値しか制限しないので、他の点の値はいくらでも大きくでき、有界でないからである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="超関数の舞台">
                <p>超関数（シュワルツの分布）は、試験関数の空間 <InlineMath math="C_c^\infty(\Omega)" /> 上の連続な線形汎関数として定義されます。この空間の位相は、局所凸空間の帰納極限として与えられ、ノルムでも距離でも表せません。局所凸空間の理論は、超関数論の土台です（偏微分方程式）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§11.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>分離的なセミノルム族は、ハウスドルフな局所凸位相を定める（Definition 11.1-1、Proposition 11.1-1）。</li>
                    <li>線形写像の連続性は <InlineMath math="q(Tx) \le C\max p_i(x)" /> で判定できる（Theorem 11.1-1）。</li>
                    <li>ノルム化可能であることは、有界な <InlineMath math="0" /> の近傍があることと同値である（Theorem 11.1-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
