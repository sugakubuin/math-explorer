import { InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PrimitiveActions() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">可移な作用は、点を自由に移し合える作用です。可移な作用の中にも、点の集まりをまとまりのまま動かすものと、そうでないものがあります。本節では、この違いを表す原始性を調べ、固定部分群の性質と結び付けます。以下、群 <InlineMath math="G" /> が2点以上の集合 <InlineMath math="X" /> に作用しているとし、固定部分群を <InlineMath math="G_x" /> と書きます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">多重可移性とブロック</h2>
            <p className="leading-relaxed">1点だけでなく、複数の点を同時に自由に移せる作用を考えます。</p>

            <ContentBox type="definition" title="Definition 1.5-1 (多重可移性)">
                <p><InlineMath math="k \geq 1" /> とする。相異なる <InlineMath math="k" /> 点の任意の2つの順序付きの組 <InlineMath math="(x_1, \ldots, x_k)" />、<InlineMath math="(y_1, \ldots, y_k)" /> に対し、すべての <InlineMath math="i" /> で <InlineMath math="g x_i = y_i" /> となる <InlineMath math="g" /> があるとき、作用は<b><InlineMath math="k" /> 重可移（<InlineMath math="k" />-transitive）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-1 (対称群の作用)">
                <p><InlineMath math="S_n" /> の <InlineMath math="\{1, \ldots, n\}" /> への作用は <InlineMath math="n" /> 重可移である。<InlineMath math="A_n" /> の作用は <InlineMath math="n \geq 3" /> のとき <InlineMath math="n - 2" /> 重可移である。正方形の頂点への二面体群の作用は可移だが、2重可移でない。隣り合う2頂点を対角の2頂点に移せないからである。</p>
            </ContentBox>
            <p className="leading-relaxed">最後の例では、対角線の両端が組のまま動きます。この「まとまり」を定式化します。</p>

            <ContentBox type="definition" title="Definition 1.5-2 (ブロックと原始的な作用)">
                <p>空でない部分集合 <InlineMath math="B \subset X" /> が、すべての <InlineMath math="g \in G" /> について <InlineMath math="gB = B" /> または <InlineMath math="gB \cap B = \emptyset" /> を満たすとき、<b>ブロック（block）</b>という。1点集合と <InlineMath math="X" /> は常にブロックであり、これらを自明なブロックという。作用が可移で、自明なブロックしかもたないとき、作用は<b>原始的（primitive）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.5-2 (正方形の対角線)">
                <p>正方形の頂点を順に <InlineMath math="1, 2, 3, 4" /> とすると、<InlineMath math="\{1, 3\}" /> は二面体群の作用のブロックである。よってこの作用は原始的でない。</p>
            </ContentBox>
            <p className="leading-relaxed">原始性を満たす代表的な作用は、2重可移な作用です。</p>

            <ContentBox type="proposition" title="Proposition 1.5-1 (2重可移ならば原始的)">
                <p>2重可移な作用は原始的である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>可移性は明らかに従う。<InlineMath math="B" /> が2点 <InlineMath math="x, y" /> を含み <InlineMath math="B \neq X" /> とする。<InlineMath math="z \in X \setminus B" /> をとると、2重可移性より <InlineMath math="gx = x" />、<InlineMath math="gy = z" /> となる <InlineMath math="g" /> がある。<InlineMath math="x \in gB \cap B" /> なので <InlineMath math="gB = B" /> となり、<InlineMath math="z = gy \in B" /> となって矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">逆は成り立ちません。素数位数の巡回群の自分自身への作用は、ブロックの大きさが位数を割るので原始的ですが、<InlineMath math="p \geq 3" /> では2重可移ではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">固定部分群の極大性</h2>
            <p className="leading-relaxed">原始性は、固定部分群だけを見れば判定できます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-1 (原始性の判定)">
                <p>作用が可移であるとする。作用が原始的であるための必要十分条件は、<InlineMath math="G_x" /> が <InlineMath math="G" /> の極大部分群であることである。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x" /> を含むブロックの全体と、<InlineMath math="G_x" /> を含む部分群の全体が対応することを示す。</p>
                <p>ブロック <InlineMath math="B \ni x" /> に対し <InlineMath math="H_B = \{ g \mid gB = B \}" /> は部分群で、<InlineMath math="g \in G_x" /> ならば <InlineMath math="x \in gB \cap B" /> なので <InlineMath math="G_x \subset H_B" /> である。可移性より、<InlineMath math="y \in B" /> には <InlineMath math="gx = y" /> となる <InlineMath math="g" /> があり、<InlineMath math="y \in gB \cap B" /> から <InlineMath math="g \in H_B" /> となる。よって <InlineMath math="B = H_B x" /> である。</p>
                <p>逆に部分群 <InlineMath math="H \supset G_x" /> に対し <InlineMath math="B = Hx" /> はブロックである。<InlineMath math="gB \cap B \neq \emptyset" /> ならば <InlineMath math="g h x = h' x" /> となり、<InlineMath math="h'^{-1} g h \in G_x \subset H" /> から <InlineMath math="g \in H" />、<InlineMath math="gB = B" /> となる。また <InlineMath math="H_B = H" /> である。</p>
                <p>したがって2つの対応は互いに逆である。自明なブロック <InlineMath math="\{x\}" />、<InlineMath math="X" /> は <InlineMath math="H = G_x" />、<InlineMath math="G" /> に対応するので、結論を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この対応により、原始性は群の内部の性質になります。</p>

            <ContentBox type="example" title="Example 1.5-3 (極大性の確認)">
                <p><InlineMath math="S_n" /> の <InlineMath math="\{1, \ldots, n\}" /> への作用は2重可移なので原始的である。したがって <InlineMath math="n" /> を固定する部分群 <InlineMath math="S_{n-1}" /> は、<InlineMath math="S_n" /> の極大部分群である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">正規部分群と原始的な作用</h2>
            <p className="leading-relaxed">原始的な作用では、正規部分群の動き方が強く制限されます。</p>

            <ContentBox type="theorem" title="Theorem 1.5-2 (正規部分群の可移性)">
                <p>作用が原始的で、<InlineMath math="N" /> が <InlineMath math="G" /> の正規部分群ならば、<InlineMath math="N" /> はすべての点を固定するか、または <InlineMath math="X" /> に可移に作用する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>軌道 <InlineMath math="Nx" /> はブロックである。実際、正規性より <InlineMath math="g(Nx) = N(gx)" /> であり、これは <InlineMath math="N" /> の別の軌道なので、<InlineMath math="Nx" /> と一致するか交わらない。原始性より <InlineMath math="Nx" /> は <InlineMath math="\{x\}" /> か <InlineMath math="X" /> である。<InlineMath math="X" /> ならば可移である。<InlineMath math="Nx = \{x\}" /> のとき、すべての軌道 <InlineMath math="N(gx) = g(Nx)" /> は1点なので、<InlineMath math="N" /> はすべての点を固定する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">この定理は、群が単純であることを示すときの基本的な道具です。</p>

            <ContentBox type="example" title="Example 1.5-4 (対称群の正規部分群)">
                <p><InlineMath math="n \geq 3" /> で <InlineMath math="N" /> を <InlineMath math="S_n" /> の自明でない正規部分群とする。<InlineMath math="S_n" /> の作用は忠実で原始的なので、<InlineMath math="N" /> は <InlineMath math="\{1, \ldots, n\}" /> に可移である。特に <InlineMath math="|N|" /> は <InlineMath math="n" /> で割り切れる。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="単純性と岩澤の補題">
                <p>原始的な作用をもち、固定部分群にアーベル正規部分群があって、その共役全体が群を生成するとき、完全群の（忠実な）像は単純になります。これは岩澤の補題と呼ばれ、射影特殊線形群の単純性の証明に使われます。有限原始群の分類は、有限単純群の分類と深く結び付いています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§1.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li><InlineMath math="k" /> 重可移な作用は、相異なる <InlineMath math="k" /> 点の組を自由に移せる。</li>
                    <li>ブロックを自明なものしかもたない可移な作用が、原始的な作用である。</li>
                    <li>原始性は、固定部分群の極大性と同値である。</li>
                    <li>原始的な作用の正規部分群は、自明に作用するか可移である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
