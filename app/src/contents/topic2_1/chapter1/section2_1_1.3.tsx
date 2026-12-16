import { InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';
import Figure from '../../../components/content/Figure';
import { Fig1_3_1 } from '../figures/Figures';

export default function Subspaces() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                あるベクトル空間の部分集合が、それ自身でもベクトル空間の公理を満たしているとき、これを「部分空間」と呼びます。
                8つの公理をすべてチェックし直す必要はなく、和とスカラー倍について「閉じている」ことだけを確認すればよいという強力な判定法が存在します。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 部分空間の定義と判定
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の定義</h2>

            <p className="leading-relaxed">
                ベクトル空間の内部には、それ自身もベクトル空間になっているような小さな集合が数多く現れます。たとえば <InlineMath math="\mathbb{R}^3" /> の中の原点を通る平面は、その上だけで和とスカラー倍を考えても外へはみ出しません。このような部分集合に名前をつけておくと、空間の構造を調べる際の基本的な単位として扱えるようになります。
            </p>

            <ContentBox type="definition" title="Definition 1.3-1 （部分空間 / Subspace）">
                <p>
                    <InlineMath math="V" /> をベクトル空間とする。<InlineMath math="V" /> の空でない部分集合 <InlineMath math="W" /> が、<InlineMath math="V" /> と同じ和とスカラー倍の演算によってそれ自身もベクトル空間となるとき、<InlineMath math="W" /> を <InlineMath math="V" /> の<b>部分空間</b>という。
                </p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-1 （自明な部分空間）">
                <p>任意のベクトル空間 <InlineMath math="V" /> に対し、<InlineMath math="\{\boldsymbol{0}\}" /> と <InlineMath math="V" /> 自身は <InlineMath math="V" /> の部分空間である。<InlineMath math="\{\boldsymbol{0}\}" /> では <InlineMath math="\boldsymbol{0}+\boldsymbol{0}=\boldsymbol{0}" />、<InlineMath math="c\boldsymbol{0}=\boldsymbol{0}" /> より和とスカラー倍について閉じており、<InlineMath math="V" /> は <InlineMath math="V" /> 自身の部分集合として閉じている。</p>
            </ContentBox>


            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の判定条件</h2>
            <ContentBox type="theorem" title="Theorem 1.3-1 （部分空間の3条件による判定）">
                <p>
                    <InlineMath math="V" /> をベクトル空間、<InlineMath math="W" /> を <InlineMath math="V" /> の部分集合とする。<InlineMath math="W" /> が <InlineMath math="V" /> の部分空間であるための必要十分条件は、以下の3条件を満たすことである。
                </p>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                    <li><strong>零ベクトルを含む：</strong> <InlineMath math="\boldsymbol{0} \in W" /> （これにより <InlineMath math="W" /> が空集合でないことが保証される）。</li>
                    <li><strong>和について閉じている：</strong> 任意の <InlineMath math="\boldsymbol{u}, \boldsymbol{v} \in W" /> に対して、<InlineMath math="\boldsymbol{u} + \boldsymbol{v} \in W" />。</li>
                    <li><strong>スカラー倍について閉じている：</strong> 任意の <InlineMath math="\boldsymbol{u} \in W" /> と任意のスカラー <InlineMath math="c" /> に対して、<InlineMath math="c\boldsymbol{u} \in W" />。</li>
                </ol>
            </ContentBox>

            <p className="leading-relaxed">
                Theorem 1.3-1 のおかげで、部分空間であることの確認は、8つの公理の検証から3つの条件の確認へと大きく簡単になります。この判定法がなぜ正しいのかを、必要性と十分性に分けて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>必要性を示す。<InlineMath math="W" /> が部分空間であるとする。<InlineMath math="W" /> は <InlineMath math="V" /> と同じ演算でベクトル空間であるから、和とスカラー倍について閉じている（条件 2, 3）。また、<InlineMath math="W" /> の零ベクトルを <InlineMath math="\boldsymbol{0}_W" /> とすると、<InlineMath math="\boldsymbol{0}_W+\boldsymbol{0}_W=\boldsymbol{0}_W" /> が <InlineMath math="V" /> の中でも成り立つので、Proposition 1.1-1 の証明で示した補助的な事実により <InlineMath math="\boldsymbol{0}_W=\boldsymbol{0}" /> である。よって <InlineMath math="\boldsymbol{0}\in W" />（条件 1）である。</p>
                <p className="mt-2">十分性を示す。3条件を仮定する。条件 2, 3 より、<InlineMath math="V" /> の和とスカラー倍は <InlineMath math="W" /> の上の演算を定め、条件 1 より <InlineMath math="W" /> は空でない。ベクトル空間の公理のうち、結合法則、交換法則、スカラー乗法の結合法則、2つの分配法則、単位元の作用は、<InlineMath math="V" /> のすべての元について成り立つ等式であるから、<InlineMath math="W" /> の元についても成り立つ。零ベクトルの公理については、条件 1 より <InlineMath math="\boldsymbol{0}\in W" /> であり、<InlineMath math="\boldsymbol{u}+\boldsymbol{0}=\boldsymbol{u}" /> が成り立つ。逆ベクトルの公理については、<InlineMath math="\boldsymbol{u}\in W" /> に対して条件 3 より <InlineMath math="(-1)\boldsymbol{u}\in W" /> であり、Proposition 1.1-1 の性質 4 より <InlineMath math="(-1)\boldsymbol{u}=-\boldsymbol{u}" /> であるから、<InlineMath math="-\boldsymbol{u}\in W" /> で <InlineMath math="\boldsymbol{u}+(-\boldsymbol{u})=\boldsymbol{0}" /> が成り立つ。したがって <InlineMath math="W" /> はベクトル空間であり、<InlineMath math="V" /> の部分空間である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                実際に判定を行うときの着眼点を補足しておきます。
            </p>


            <ContentBox type="remark" title="判定の注意点（まず零ベクトルを探す）">
                <p>
                    部分空間であることを示す際は、何より先に「<strong>零ベクトル <InlineMath math="\boldsymbol{0}" /> がそこに含まれるか？</strong>」を確認するのがコツです。なぜなら、原点（零ベクトル）を通らない平面や直線は、スカラー倍（たとえば <InlineMath math="0" /> 倍）について閉じていないため、即座に部分空間ではないと判定できるからです。
                </p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            {/* ──────────────────────────────
                 部分空間の例と非例
            ────────────────────────────── */}
            <h2 className="text-2xl font-bold mt-8 mb-6">部分空間の例と非例</h2>

            <ContentBox type="example" title="Example 1.3-2 （原点を通る平面）">
                <p><InlineMath math="V=\mathbb{R}^3" /> の部分集合 <InlineMath math="W=\{(x,y,z)\mid 2x-3y+z=0\}" /> は部分空間である。</p>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                    <li>零ベクトル：<InlineMath math="(0,0,0)" /> は <InlineMath math="2\cdot 0-3\cdot 0+0=0" /> を満たす。</li>
                    <li>和：<InlineMath math="(x_1,y_1,z_1),(x_2,y_2,z_2)\in W" /> のとき <InlineMath math="2(x_1+x_2)-3(y_1+y_2)+(z_1+z_2)=0+0=0" /> となり、和も <InlineMath math="W" /> に属する。</li>
                    <li>スカラー倍：<InlineMath math="2(cx_1)-3(cy_1)+(cz_1)=c(2x_1-3y_1+z_1)=0" /> となる。</li>
                </ul>
                <p className="mt-2">以上より3条件を満たす。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-3 （反例（零ベクトルを含まない））">
                <p><InlineMath math="W=\{(x,y,z)\mid x+y+z=1\}" /> は、<InlineMath math="(0,0,0)" /> が <InlineMath math="0\neq 1" /> より <InlineMath math="W" /> に属さないので、零ベクトルを含まず部分空間ではない。</p>
            </ContentBox>

            <Figure label="Figure 1.3-1" caption={<><InlineMath math="\mathbb{R}^3" /> の2つの平面。原点を通る平面 <InlineMath math="2x-3y+z=0" /> は部分空間であり、原点を通らない平面 <InlineMath math="x+y+z=1" /> は零ベクトルを含まないので部分空間でない。</>}>
                <Fig1_3_1 />
            </Figure>

            <p className="leading-relaxed">部分空間でない例を、もう1つ見ます。</p>

            <ContentBox type="example" title="Example 1.3-4 （反例（和について閉じない））">
                <p><InlineMath math="W=\{(x,y)\in\mathbb{R}^2\mid xy=0\}" />（座標軸の和集合）を考える。<InlineMath math="(1,0)" /> と <InlineMath math="(0,1)" /> はともに <InlineMath math="W" /> に属するが、その和 <InlineMath math="(1,1)" /> は <InlineMath math="1\cdot 1=1\neq 0" /> より <InlineMath math="W" /> に属さない。和について閉じていないので部分空間ではない。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.3-5 （行列空間の部分空間）">
                <p><InlineMath math="M_2(\mathbb{R})" /> の対称行列全体 <InlineMath math="W=\{A\mid A^T=A\}" /> は部分空間である。零行列は <InlineMath math="O^T=O" /> を満たし、<InlineMath math="A^T=A" />、<InlineMath math="B^T=B" /> ならば <InlineMath math="(A+B)^T=A^T+B^T=A+B" />、<InlineMath math="(cA)^T=cA^T=cA" /> となるので、和とスカラー倍について閉じている。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />


            <p className="leading-relaxed">
                ここまでで、この節では「部分空間の定義と判定」について見てきました。最後に、要点をまとめておきます。次の §1.4 では「線形結合と生成系」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§1.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ベクトル空間におけるベクトル空間の構造を持った部分集合を<strong>部分空間</strong>と呼ぶ（Definition 1.3-1）。</li>
                    <li>ある集合が部分空間であることを示すには、「和について閉じているか」「スカラー倍について閉じているか」「零ベクトルを含むか」の3条件を確認すればよい（Theorem 1.3-1）。</li>
                    <li>「原点（零要素）を含まない集合」や「マイナス倍ではみ出てしまう領域（例：<InlineMath math="x \ge 0" />）」は部分空間にならない（Example 1.3-1）。</li>
                    <li>部分空間の典型例（原点を通る平面、対称行列全体）と反例（零ベクトルを含まない集合、和について閉じない座標軸の和集合）は Example 1.3-2〜Example 1.3-5 で確認できる。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
