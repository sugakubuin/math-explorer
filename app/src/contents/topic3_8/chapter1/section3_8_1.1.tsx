import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig1_1_1 } from '../figures/Figures';

export default function GroupActionDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                群論の基礎では、群を演算をもつ集合として調べます。しかし群が数学に登場するのは、多くの場合「何かを動かすもの」としてです。正方形を回転や鏡映で動かす二面体群、数字を並べ替える対称群、ベクトルを変換する行列群がその例です。この「動かす」という働きを抽象化したのが群の作用です。作用を使うと、群を外から眺めることができ、群そのものの構造（第 3 章のシローの定理など）や、数え上げの問題（第 2 章）に強力な道具が得られます。この節では、作用の定義と、作用が置換群への準同型と同じものであることを学びます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">左作用と右作用</h2>

            <p className="leading-relaxed">
                群の元 <InlineMath math="g" /> が集合の点 <InlineMath math="x" /> を別の点に移すとき、満たしてほしい性質は 2 つです。単位元は何も動かさないこと、そして <InlineMath math="h" /> で動かしてから <InlineMath math="g" /> で動かすことが、積 <InlineMath math="gh" /> で動かすことと同じになることです。
            </p>

            <ContentBox type="definition" title="Definition 1.1-1 (左作用)">
                <p><InlineMath math="G" /> を群、<InlineMath math="X" /> を集合とする。写像 <InlineMath math="G \times X \to X" />、<InlineMath math="(g, x) \mapsto g \cdot x" /> が次の 2 条件を満たすとき、これを <InlineMath math="G" /> の <InlineMath math="X" /> への<b>左作用（left action）</b>という。</p>
                <p>(1) すべての <InlineMath math="x \in X" /> について <InlineMath math="e \cdot x = x" />。</p>
                <p>(2) すべての <InlineMath math="g, h \in G" />、<InlineMath math="x \in X" /> について <InlineMath math="(gh) \cdot x = g \cdot (h \cdot x)" />。</p>
                <p>このとき <InlineMath math="G" /> は <InlineMath math="X" /> に作用するといい、<InlineMath math="X" /> を <b><InlineMath math="G" />-集合（<InlineMath math="G" />-set）</b>という。<InlineMath math="g \cdot x" /> を単に <InlineMath math="gx" /> と書くこともある。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-1 (作用の基本的な例)">
                <p>(1) 対称群 <InlineMath math="S_n" /> は <InlineMath math="\{1, \ldots, n\}" /> に <InlineMath math="\sigma \cdot i = \sigma(i)" /> で作用する。恒等置換はすべての点を固定し、積 <InlineMath math="\sigma\tau" /> は <InlineMath math="\tau" /> を先に施す写像の合成なので <InlineMath math="(\sigma\tau)(i) = \sigma(\tau(i))" /> である。これを <InlineMath math="S_n" /> の<b>自然な作用</b>という。</p>
                <p>(2) 一般線形群 <InlineMath math="GL_n(\mathbb{R})" /> は <InlineMath math="\mathbb{R}^n" /> に行列の積 <InlineMath math="A \cdot \boldsymbol{v} = A\boldsymbol{v}" /> で作用する。単位行列 <InlineMath math="I" /> について <InlineMath math="I\boldsymbol{v} = \boldsymbol{v}" />、行列の積の結合律から <InlineMath math="(AB)\boldsymbol{v} = A(B\boldsymbol{v})" /> である。</p>
                <p>(3) 加法群 <InlineMath math="\mathbb{Z}" /> は <InlineMath math="\mathbb{Z}/n\mathbb{Z}" /> に <InlineMath math="k \cdot \overline{m} = \overline{k + m}" /> で作用する。単位元 0 について <InlineMath math="0 \cdot \overline{m} = \overline{m}" />、また <InlineMath math="(k + l) \cdot \overline{m} = \overline{k + l + m} = k \cdot (l \cdot \overline{m})" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                群の元を点の右側から作用させる書き方もあります。この場合は、積の順序が逆に反映されます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-2 (右作用)">
                <p>写像 <InlineMath math="X \times G \to X" />、<InlineMath math="(x, g) \mapsto x \cdot g" /> が、すべての <InlineMath math="x" /> について <InlineMath math="x \cdot e = x" />、すべての <InlineMath math="g, h" />、<InlineMath math="x" /> について</p>
                <BlockMath math="x \cdot (gh) = (x \cdot g) \cdot h" />
                <p>を満たすとき、これを <InlineMath math="G" /> の <InlineMath math="X" /> への<b>右作用（right action）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-2 (右乗法と、作用にならない例)">
                <p>(1) 群 <InlineMath math="G" /> は自分自身に右からの積 <InlineMath math="x \cdot g = xg" /> で右作用する。実際 <InlineMath math="xe = x" />、結合律より <InlineMath math="x(gh) = (xg)h" /> である。</p>
                <p>(2) 一方、<InlineMath math="x \cdot g = gx" /> と定めると、右作用の条件は <InlineMath math="ghx = hgx" /> を要求するので、<InlineMath math="G" /> が非可換なら成り立たない。たとえば <InlineMath math="G = S_3" />、<InlineMath math="g = (1\,2)" />、<InlineMath math="h = (2\,3)" />、<InlineMath math="x = e" /> とすると、<InlineMath math="gh = (1\,2\,3)" />、<InlineMath math="hg = (1\,3\,2)" /> であり、<InlineMath math="x \cdot (gh) = (1\,2\,3)" /> と <InlineMath math="(x \cdot g) \cdot h = (1\,3\,2)" /> は異なる。</p>
            </ContentBox>

            <p className="leading-relaxed">
                Example 1.1-2 (2) は、左からの積を右作用とみなすと失敗することを示しています。しかし逆元をはさめば、左作用と右作用は互いに移り合います。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-1 (左作用と右作用の対応)">
                <p><InlineMath math="G" /> の <InlineMath math="X" /> への左作用について、<InlineMath math="x * g = g^{-1} \cdot x" /> と定めると、<InlineMath math="*" /> は右作用である。逆に右作用 <InlineMath math="*" /> から <InlineMath math="g \cdot x = x * g^{-1}" /> と定めると左作用が得られ、この 2 つの対応は互いに逆である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="x * e = e^{-1} \cdot x = e \cdot x = x" /> である。また <InlineMath math="(gh)^{-1} = h^{-1}g^{-1}" /> と左作用の条件 (2) より</p>
                <BlockMath math="\begin{aligned} x * (gh) &= (h^{-1}g^{-1}) \cdot x = h^{-1} \cdot (g^{-1} \cdot x) \\ &= (x * g) * h \end{aligned}" />
                <p>なので、<InlineMath math="*" /> は右作用である。右作用から左作用を作る場合も同様に、<InlineMath math="(gh) \cdot x = x * (h^{-1}g^{-1}) = (x * h^{-1}) * g^{-1} = g \cdot (h \cdot x)" /> となる。最後に、左作用から右作用を作り、さらに左作用に戻すと <InlineMath math="x * g^{-1} = (g^{-1})^{-1} \cdot x = g \cdot x" /> となって元に戻る。逆向きも同様である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                この対応があるので、どちらか一方を調べれば十分です。
            </p>

            <ContentBox type="remark" title="左作用を基本とする理由と置換の積の流儀">
                <p>以後この講義では、とくに断らない限り左作用を扱います。通常の約束どおり、置換の積 <InlineMath math="\sigma\tau" /> は「<InlineMath math="\tau" /> を先に施す」写像の合成としているので、置換を点の左に書く左作用と相性がよいからです。一方、置換を <InlineMath math="i^\sigma" /> のように右肩に書き、積 <InlineMath math="\sigma\tau" /> を「<InlineMath math="\sigma" /> を先に施す」と読む流儀の本もあります。この流儀では右作用が自然になります。どちらの流儀でも数学的内容は変わりませんが、文献を読むときは積の順序に注意が必要です。§5.3 のトッド＝コクセター法では、剰余類に右から作用させる方が計算しやすいので、右作用を使います。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">作用と置換表現</h2>

            <p className="leading-relaxed">
                作用が与えられると、各元 <InlineMath math="g" /> は写像 <InlineMath math="X \to X" />、<InlineMath math="x \mapsto g \cdot x" /> を定めます。これは集合 <InlineMath math="X" /> の置換になり、作用は群から対称群 <InlineMath math="S_X" />（<InlineMath math="X" /> から <InlineMath math="X" /> への全単射全体のなす群）への準同型と同じものになります。
            </p>

            <ContentBox type="proposition" title="Proposition 1.1-2 (作用と準同型の対応)">
                <p><InlineMath math="G" /> の <InlineMath math="X" /> への左作用が与えられたとき、<InlineMath math="\rho(g)(x) = g \cdot x" /> と定めると、<InlineMath math="\rho(g) \in S_X" /> であり、<InlineMath math="\rho : G \to S_X" /> は準同型である。逆に準同型 <InlineMath math="\rho : G \to S_X" /> から <InlineMath math="g \cdot x = \rho(g)(x)" /> と定めると左作用が得られる。この 2 つの対応は互いに逆である。準同型 <InlineMath math="\rho" /> を作用の<b>置換表現（permutation representation）</b>という。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>作用の条件 (2) と (1) より</p>
                <BlockMath math="\begin{aligned} \rho(g)(\rho(g^{-1})(x)) &= (gg^{-1}) \cdot x = x, \\ \rho(g^{-1})(\rho(g)(x)) &= (g^{-1}g) \cdot x = x \end{aligned}" />
                <p>なので、<InlineMath math="\rho(g)" /> は <InlineMath math="\rho(g^{-1})" /> を逆写像にもつ全単射である。また条件 (2) は、すべての <InlineMath math="x" /> について <InlineMath math="\rho(gh)(x) = \rho(g)(\rho(h)(x))" />、すなわち <InlineMath math="\rho(gh) = \rho(g) \circ \rho(h)" /> と同じことなので、<InlineMath math="\rho" /> は準同型である。</p>
                <p className="mt-4">逆に <InlineMath math="\rho" /> が準同型なら、<InlineMath math="\rho(e)" /> は <InlineMath math="S_X" /> の単位元すなわち恒等写像なので条件 (1) が成り立ち、<InlineMath math="\rho(gh) = \rho(g) \circ \rho(h)" /> から条件 (2) が成り立つ。2 つの構成はどちらも <InlineMath math="g \cdot x = \rho(g)(x)" /> という同じ関係を表すので、互いに逆である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                群が自分自身に作用する 2 つの基本的な方法から、基本的な準同型が改めて得られます。
            </p>

            <ContentBox type="example" title="Example 1.1-3 (左乗法作用と共役作用)">
                <p>(1) 群 <InlineMath math="G" /> は自分自身に左からの積 <InlineMath math="g \cdot x = gx" /> で作用する（<b>左乗法作用</b>）。その置換表現 <InlineMath math="G \to S_G" /> は、2-8 群論I の Theorem 5.3-3（ケーリーの定理）の証明に現れた準同型 <InlineMath math="g \mapsto \lambda_g" /> そのものである。</p>
                <p>(2) 群 <InlineMath math="G" /> は自分自身に <InlineMath math="g \cdot x = gxg^{-1}" /> で作用する（<b>共役作用</b>）。実際 <InlineMath math="exe^{-1} = x" />、<InlineMath math="(gh)x(gh)^{-1} = g(hxh^{-1})g^{-1}" /> である。各 <InlineMath math="\rho(g)" /> は内部自己同型なので、置換表現は準同型 <InlineMath math="G \to \mathrm{Aut}(G)" /> を与える。</p>
            </ContentBox>

            <p className="leading-relaxed">
                作用の性質のうち、とくによく使う 2 つに名前を付けます。
            </p>

            <ContentBox type="definition" title="Definition 1.1-3 (推移的な作用と忠実な作用)">
                <p><InlineMath math="G" /> が <InlineMath math="X" /> に作用しているとする。</p>
                <p>(1) 任意の <InlineMath math="x, y \in X" /> について <InlineMath math="g \cdot x = y" /> となる <InlineMath math="g \in G" /> が存在するとき、作用は<b>推移的（transitive）</b>であるという。</p>
                <p>(2) 置換表現 <InlineMath math="\rho : G \to S_X" /> の核 <InlineMath math="\ker\rho = \{g \in G \mid g \cdot x = x \text{ がすべての } x \text{ で成り立つ}\}" /> を<b>作用の核</b>という。<InlineMath math="\ker\rho = \{e\}" />、すなわち <InlineMath math="\rho" /> が単射のとき、作用は<b>忠実（faithful）</b>であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.1-4 (推移性と忠実性の判定)">
                <p>(1) <InlineMath math="S_n" /> の自然な作用は推移的である。<InlineMath math="i \neq j" /> なら互換 <InlineMath math="(i\,j)" /> が <InlineMath math="i" /> を <InlineMath math="j" /> に移すからである。また、すべての点を固定する置換は恒等置換だけなので、忠実である。</p>
                <p>(2) 二面体群 <InlineMath math="D_4" /> は、正方形の頂点 <InlineMath math="0, 1, 2, 3" /> の 2 本の対角線 <InlineMath math="d_1 = \{0, 2\}" />、<InlineMath math="d_2 = \{1, 3\}" /> の集合に作用する。回転 <InlineMath math="r" /> は <InlineMath math="d_1" /> と <InlineMath math="d_2" /> を入れ替えるので、作用は推移的である。一方、<InlineMath math="r^2(x) = x + 2" /> と <InlineMath math="s(x) = -x" /> はどちらも各対角線をそれ自身に移すので、核は <InlineMath math="\{e, r^2, s, r^2s\}" /> を含む。<InlineMath math="r" />、<InlineMath math="r^3" />、<InlineMath math="rs" />、<InlineMath math="r^3s" /> は 2 本を入れ替えるので、核はちょうどこの位数 4 の部分群であり、作用は忠実でない。</p>
            </ContentBox>

            <Figure label="Figure 1.1-1" caption={<>2 本の対角線への作用。<InlineMath math="r" /> は <InlineMath math="d_1=\{0,2\}" /> と <InlineMath math="d_2=\{1,3\}" /> を入れ替え、<InlineMath math="r^2" />、<InlineMath math="s" /> は各対角線をそれ自身に移す。</>}>
                <Fig1_1_1 />
            </Figure>

            <p className="leading-relaxed">
                群が部分群の剰余類全体に作用する例は、第 3 章のシローの定理の証明で中心的な役割を果たします。
            </p>

            <ContentBox type="example" title="Example 1.1-5 (剰余類への左乗法作用)">
                <p><InlineMath math="H" /> を <InlineMath math="G" /> の部分群とし、左剰余類全体を <InlineMath math="G/H" /> と書く。<InlineMath math="g \cdot aH = gaH" /> は well-defined である。実際 <InlineMath math="aH = bH" /> なら <InlineMath math="b^{-1}a \in H" /> であり、<InlineMath math="(gb)^{-1}(ga) = b^{-1}a \in H" /> より <InlineMath math="gaH = gbH" /> となる。作用の 2 条件は積の結合律から従い、<InlineMath math="(ba^{-1}) \cdot aH = bH" /> なので推移的である。</p>
                <p className="mt-4">具体的に <InlineMath math="G = S_3" />、<InlineMath math="H = \{e, (1\,2)\}" /> とすると、剰余類は</p>
                <BlockMath math="\begin{aligned} C_1 &= H = \{e, (1\,2)\}, \\ C_2 &= (1\,3)H = \{(1\,3), (1\,2\,3)\}, \\ C_3 &= (2\,3)H = \{(2\,3), (1\,3\,2)\} \end{aligned}" />
                <p>の 3 つである（<InlineMath math="(1\,3)(1\,2) = (1\,2\,3)" />、<InlineMath math="(2\,3)(1\,2) = (1\,3\,2)" />）。<InlineMath math="(1\,2)" /> を左から掛けると <InlineMath math="(1\,2)(1\,3) = (1\,3\,2)" /> より <InlineMath math="C_2 \mapsto C_3" />、同様に <InlineMath math="C_3 \mapsto C_2" />、<InlineMath math="C_1 \mapsto C_1" /> となる。つまり <InlineMath math="(1\,2)" /> は 3 つの剰余類の互換として働く。</p>
            </ContentBox>

            <p className="leading-relaxed">
                作用とは、抽象的な群を具体的な置換の群として「表現」することだといえます。
            </p>

            <ContentBox type="remark" title="作用は群を具体化する">
                <p>Proposition 1.1-2 により、群の作用を与えることは、群を置換の群として表すことと同じです。忠実な作用なら、<InlineMath math="G" /> は <InlineMath math="S_X" /> の部分群と同型になります。ケーリーの定理はその最初の例です。同じ群でも、作用させる集合を変えると違う姿が見えます。たとえば <InlineMath math="S_4" /> は 4 点への自然な作用のほか、正四面体や立方体の対称性としても現れます（§1.4、§2.3）。置換のかわりに線形写像を使う「線形表現」は、表現論で扱います。</p>
            </ContentBox>


            <p className="leading-relaxed">
                以上で「作用の定義」の説明を終えます。最後に、この節の要点を振り返っておきます。次の §1.2 では「軌道（Orbit）」を扱います。
            </p>

            <ContentBox type="note" title="§1.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>群 <InlineMath math="G" /> の集合 <InlineMath math="X" /> への左作用は、<InlineMath math="e \cdot x = x" /> と <InlineMath math="(gh) \cdot x = g \cdot (h \cdot x)" /> を満たす写像である。右作用とは逆元を通じて一対一に対応する。</li>
                    <li>左作用は、置換表現と呼ばれる準同型 <InlineMath math="G \to S_X" /> と一対一に対応する。</li>
                    <li>左乗法作用からケーリーの定理が、共役作用から <InlineMath math="G \to \mathrm{Aut}(G)" /> が得られる。</li>
                    <li>どの点もどの点にも移せる作用を推移的、核が自明な作用を忠実という。剰余類 <InlineMath math="G/H" /> への左乗法作用は推移的である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
