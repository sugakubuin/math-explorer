import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig421a } from '../figures/Figures';

export default function MuOperator() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">

            <p className="leading-relaxed">原始再帰関数は広い類ですが、計算できる関数のすべてではありません。前の節の関数は、繰り返しの回数が計算を始める前に決まっていました。実際のプログラムには、条件が成り立つまで探し続けるという繰り返しがあります。</p>

            <p className="leading-relaxed">上限のない探索を許すと、2つのことが起こります。作れる関数が本当に増えます。その代わり、探索がいつまでも終わらず、値が定まらない入力が出てきます。この節では、値をもたない場合を含む関数を正面から扱います。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">部分関数と最小化</h2>

            <p className="leading-relaxed">まず、値が定まらないことを許した関数の言葉を決めます。</p>

            <ContentBox type="definition" title="Definition 1.2-1 (部分関数と最小化)">
                <p><InlineMath math="\mathbb{N}^n" /> の部分集合で定義された <InlineMath math="\mathbb{N}" /> への写像を<b>部分関数</b>（partial function）という。<InlineMath math="f(\vec{x})" /> が定義されることを <InlineMath math="f(\vec{x}) \downarrow" />、定義されないことを <InlineMath math="f(\vec{x}) \uparrow" /> と書く。定義域が <InlineMath math="\mathbb{N}^n" /> 全体のとき<b>全域関数</b>という。<InlineMath math="f \simeq g" /> は、両辺の定義される入力が一致し、そこで値が等しいことを表す。</p>
                <p className="mt-2">部分関数 <InlineMath math="g" /> から、<b>最小化作用素</b>（<InlineMath math="\mu" /> 作用素、minimization operator）で <InlineMath math="f(\vec{x}) \simeq \mu y \, [g(\vec{x}, y) = 0]" /> を定める。<InlineMath math="f(\vec{x}) = y" /> であるのは、<InlineMath math="g(\vec{x}, y) = 0" /> であり、すべての <InlineMath math="z < y" /> で <InlineMath math="g(\vec{x}, z)" /> が定義されて <InlineMath math="0" /> でないときである。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-1 (探索で定まる関数)">
                <p><InlineMath math="\mu y \, [(x + 1) \mathbin{\dot{-}} (y + 1)^2 = 0]" /> は、<InlineMath math="(y + 1)^2 > x" /> となる最小の <InlineMath math="y" />、すなわち <InlineMath math="\sqrt{x}" /> の整数部分である。<InlineMath math="x = 10" /> なら <InlineMath math="y = 3" /> となる。一方、<InlineMath math="\mu y \, [x + y + 1 = 0]" /> は、条件をみたす <InlineMath math="y" /> がないので、どの <InlineMath math="x" /> でも定義されない。</p>
            </ContentBox>

            <p className="leading-relaxed">部分関数の合成では、内側の値が1つでも定まらなければ、全体も定まらないと約束します。プログラムが途中で止まらなくなれば、先へ進めないのと同じです。</p>

            <ContentBox type="definition" title="Definition 1.2-2 (部分再帰関数)">
                <p>基本関数から、合成、原始再帰、最小化を有限回使って得られる部分関数を<b>部分再帰関数</b>（partial recursive function、<InlineMath math="\mu" /> 再帰関数）という。全域である部分再帰関数を<b>再帰関数</b>（recursive function、<b>一般再帰関数</b>、<b>計算可能関数</b> computable function）という。関係は、特性関数が再帰関数のとき<b>再帰的</b>（<b>決定可能</b>、decidable）であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-2 (逆関数の探索)">
                <p><InlineMath math="f" /> を再帰関数とするとき、<InlineMath math="g(x) \simeq \mu y \, [|f(y) - x| = 0]" /> は部分再帰関数である。<InlineMath math="f(y) = 2y" /> なら、<InlineMath math="g(x)" /> は <InlineMath math="x" /> が偶数のとき <InlineMath math="x/2" /> で、奇数のとき定義されない。</p>
            </ContentBox>

            <p className="leading-relaxed">原始再帰関数は再帰関数です。逆が成り立つかどうかは自明ではありません。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">原始再帰的でない再帰関数</h2>

            <p className="leading-relaxed">原始再帰の回数を入力で変えるような関数を作ると、原始再帰関数の枠を飛び出します。代表例がアッカーマン関数（Ackermann function、ここではペーターによる2変数版）です。</p>

            <ContentBox type="definition" title="Definition 1.2-3 (アッカーマン関数)">
                <p>次の3式で定まる関数 <InlineMath math="A" /> を<b>アッカーマン関数</b>という。</p>
                <BlockMath math="\begin{aligned} A(0, y) &= y + 1, \\ A(x + 1, 0) &= A(x, 1), \\ A(x + 1, y + 1) &= A(x, A(x + 1, y)) \end{aligned}" />
            </ContentBox>

            <ContentBox type="example" title="Example 1.2-3 (小さい第1引数)">
                <p><InlineMath math="A(1, y) = y + 2" />、<InlineMath math="A(2, y) = 2y + 3" />、<InlineMath math="A(3, y) = 2^{y+3} - 3" /> である。たとえば <InlineMath math="A(2, 0) = A(1, 1) = 3" /> で、<InlineMath math="A(2, y + 1) = A(1, A(2, y)) = A(2, y) + 2" /> から2番目の式が出る。3番目は <InlineMath math="A(3, 0) = A(2, 1) = 5" /> と <InlineMath math="A(3, y + 1) = 2 A(3, y) + 3" /> による。<InlineMath math="A(4, 2)" /> は十進で約2万桁の数になる。</p>
            </ContentBox>

            <p className="leading-relaxed">第1引数が1つ増えるごとに、増え方の段階が足し算、掛け算、累乗と上がっていきます。</p>

            <Figure label="Figure 1.2-1" caption={<><InlineMath math="A(1, y)" />、<InlineMath math="A(2, y)" />、<InlineMath math="A(3, y)" /> の値（縦軸は対数目盛）</>}>
                <Fig421a />
            </Figure>

            <p className="leading-relaxed">この増大の速さを不等式にします。</p>

            <ContentBox type="lemma" title="Lemma 1.2-1 (増大性)">
                <p>すべての <InlineMath math="x, y" /> について次が成り立つ。</p>
                <p className="mt-2">(1) <InlineMath math="A(x, y) > y" /> であり、<InlineMath math="A(x, y + 1) > A(x, y)" /> である。</p>
                <p className="mt-2">(2) <InlineMath math="A(x + 1, y) \geq A(x, y + 1)" /> であり、<InlineMath math="A(x + 1, y) > A(x, y)" /> である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) 前半を <InlineMath math="x" /> の帰納法で示す。<InlineMath math="x = 0" /> は定義による。<InlineMath math="x + 1" /> の場合を <InlineMath math="y" /> の帰納法で示す。<InlineMath math="A(x + 1, 0) = A(x, 1) > 1" /> である。また <InlineMath math="A(x + 1, y + 1) = A(x, A(x + 1, y))" /> は <InlineMath math="A(x + 1, y)" /> より大きく、帰納法の仮定 <InlineMath math="A(x + 1, y) > y" /> と合わせて <InlineMath math="y + 1" /> より大きい。後半は、<InlineMath math="x = 0" /> なら明らかで、<InlineMath math="x + 1" /> なら <InlineMath math="A(x + 1, y + 1) = A(x, A(x + 1, y)) > A(x + 1, y)" /> である。</p>
                <p className="mt-2">(2) 前半を <InlineMath math="y" /> の帰納法で示す。<InlineMath math="y = 0" /> は定義から等号である。<InlineMath math="y" /> で成り立つとすると、<InlineMath math="A(x + 1, y) \geq A(x, y + 1) \geq y + 2" /> だから、(1) の単調性より次を得る。</p>
                <BlockMath math="A(x + 1, y + 1) = A(x, A(x + 1, y)) \geq A(x, y + 2)" />
                <p className="mt-2">後半は、前半と <InlineMath math="A(x, y + 1) > A(x, y)" /> から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明は2つに分かれます。値を表に書き出して探せることを示す部分と、どの原始再帰関数よりも速く増えることを示す部分です。</p>

            <ContentBox type="theorem" title="Theorem 1.2-1 (アッカーマン関数)">
                <p>アッカーマン関数は再帰関数であるが、原始再帰関数ではない。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>全域性は、<InlineMath math="x" /> の帰納法の中で <InlineMath math="y" /> の帰納法を行えば分かる。再帰性を示す。3つ組 <InlineMath math="(x, y, v)" /> の符号を並べた列の符号 <InlineMath math="c" /> が「正しい表」であるとは、各項 <InlineMath math="(x, y, v)" /> が次をみたすこととする。<InlineMath math="x = 0" /> なら <InlineMath math="v = y + 1" /> である。<InlineMath math="x > 0" />、<InlineMath math="y = 0" /> なら、表に <InlineMath math="(x - 1, 1, v)" /> がある。<InlineMath math="x > 0" />、<InlineMath math="y > 0" /> なら、ある <InlineMath math="w" /> で表に <InlineMath math="(x, y - 1, w)" /> と <InlineMath math="(x - 1, w, v)" /> がある。<InlineMath math="w" /> は表の項の第2成分なので <InlineMath math="w < c" /> であり、この条件は有界な量化だけで書けるから原始再帰的である。正しい表に現れる <InlineMath math="v" /> は <InlineMath math="A(x, y)" /> に等しく（<InlineMath math="(x, y)" /> に関する同じ帰納法）、<InlineMath math="A(x, y)" /> の計算に使う値を集めれば正しい表ができる。よって、<InlineMath math="(x, y, \cdot)" /> を含む正しい表を最小化で探し、第3成分を取り出せば <InlineMath math="A(x, y)" /> が得られる。</p>
                <p className="mt-2">原始再帰的でないことを示す。各原始再帰関数 <InlineMath math="f" /> に対して定数 <InlineMath math="c" /> があり、<InlineMath math="M = \max \vec{x}" /> として <InlineMath math="f(\vec{x}) < A(c, M)" /> となることを、作り方に関する帰納法で示す。基本関数は <InlineMath math="c = 1" /> でよい。合成 <InlineMath math="f = h(g_1, \dots, g_m)" /> では、<InlineMath math="h" /> と <InlineMath math="g_i" /> の定数の最大値を <InlineMath math="d" /> とすると、補題より次を得る。</p>
                <BlockMath math="\begin{aligned} f(\vec{x}) &< A(d, A(d + 1, M)) \\ &= A(d + 1, M + 1) \leq A(d + 2, M) \end{aligned}" />
                <p className="mt-2">原始再帰 <InlineMath math="f(\vec{x}, 0) = g(\vec{x})" />、<InlineMath math="f(\vec{x}, y + 1) = h(\vec{x}, y, f(\vec{x}, y))" /> では、<InlineMath math="g, h" /> の定数より大きい <InlineMath math="d" /> をとり、<InlineMath math="m = \max \vec{x}" /> として <InlineMath math="f(\vec{x}, y) < A(d, m + y)" /> を <InlineMath math="y" /> の帰納法で示す。<InlineMath math="y = 0" /> は明らかである。<InlineMath math="m, y, f(\vec{x}, y)" /> はいずれも <InlineMath math="A(d, m + y)" /> 以下なので、次が成り立つ。</p>
                <BlockMath math="\begin{aligned} f(\vec{x}, y + 1) &< A(d - 1, A(d, m + y)) \\ &= A(d, m + y + 1) \end{aligned}" />
                <p className="mt-2"><InlineMath math="m + y \leq 2M < A(2, M)" /> だから、合成の場合と同じ評価により <InlineMath math="f(\vec{x}, y) < A(e + 2, M)" />（<InlineMath math="e = \max(d, 2)" />）となる。</p>
                <p className="mt-2">最後に、<InlineMath math="A" /> が原始再帰的なら <InlineMath math="x \mapsto A(x, x)" /> もそうなので、ある <InlineMath math="c" /> で <InlineMath math="A(x, x) < A(c, x)" /> がすべての <InlineMath math="x" /> で成り立つ。<InlineMath math="x = c" /> とすると矛盾する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">証明の後半は、原始再帰の段数を固定すると増大の速さに天井ができる、という主張です。アッカーマン関数はすべての段を1つにまとめているので、どの天井も突き抜けます。</p>

            <ContentBox type="remark" title="全域性は見ただけでは分からない">
                <p>再帰関数の定義には「全域である」という条件が付いています。最小化を使って作った関数が全域かどうかは、作り方を眺めても一般には判定できません。第2章で、この判定がアルゴリズムでは不可能であることを示します。そのため計算の理論では、部分関数の類を基本に据えます。</p>
            </ContentBox>

            <p className="leading-relaxed">探索を許すことで何が増え、何を失ったかを振り返ります。</p>

            <ContentBox type="note" title="§1.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>最小化作用素は、上限のない探索を表し、値が定まらない入力を生む。</li>
                    <li>部分再帰関数のうち全域のものが再帰関数（計算可能関数）である。</li>
                    <li>アッカーマン関数は再帰関数だが原始再帰的でない。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
