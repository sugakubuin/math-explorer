import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function HerbrandAndResolution() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">一階述語論理の充足可能性は、あらゆる構造を相手にするため、直接には調べられません。本節では、記号だけから作る構造を調べれば十分であるというエルブランの定理と、そこから生まれた機械的な証明法である導出原理を学びます。本節の言語は、等号をもたず、定数記号を少なくとも1つもつとします（なければ1つ追加します）。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エルブランの定理</h2>
            <p className="leading-relaxed">スコーレム化により、全称の文だけを考えます。</p>

            <ContentBox type="definition" title="Definition 5.5-1 (エルブラン領域と基礎例)">
                <p>変数を含まない項（基礎項、閉項）の全体を<b>エルブラン領域（Herbrand universe）</b> <InlineMath math="H" /> という。対象領域が <InlineMath math="H" /> で、関数記号を <InlineMath math="f(t_1, \dots, t_n)" /> という項そのものを作る操作と解釈する構造を<b>エルブラン構造（Herbrand structure）</b>という。量化子を含まない <InlineMath math="\psi" /> の変数に <InlineMath math="H" /> の元を代入した文を、<b>基礎例（ground instance）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-1 (エルブラン領域)">
                <p>定数 <InlineMath math="a" /> と1変数関数記号 <InlineMath math="f" /> があれば、<InlineMath math="H = \{ a, f(a), f(f(a)), \dots \}" /> である。<InlineMath math="\forall x\, (P(x) \to P(f(x)))" /> の基礎例は、<InlineMath math="P(a) \to P(f(a))" />、<InlineMath math="P(f(a)) \to P(f(f(a)))" /> などである。</p>
            </ContentBox>
            <p className="leading-relaxed">全称の文の充足可能性は、基礎例の充足可能性に帰着します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-1 (エルブランの定理)">
                <p><InlineMath math="\Gamma" /> を <InlineMath math="\forall \bar{x}\, \psi" />（<InlineMath math="\psi" /> は量化子を含まない）の形の文の集合とする。<InlineMath math="\Gamma" /> が充足不可能であることと、<InlineMath math="\Gamma" /> の基礎例の有限集合で充足不可能なものがあることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\Gamma" /> の基礎例の全体を <InlineMath math="\Gamma_g" /> とする。<InlineMath math="\Gamma" /> が充足可能なことと <InlineMath math="\Gamma_g" /> が充足可能なことが同値であることを示す。</p>
                <p><InlineMath math="\mathcal{M} \models \Gamma" /> ならば、全称の文からその基礎例が従うので <InlineMath math="\mathcal{M} \models \Gamma_g" /> である。逆に <InlineMath math="\mathcal{M} \models \Gamma_g" /> とする。エルブラン構造 <InlineMath math="\mathcal{H}" /> の述語を、<InlineMath math="\mathcal{H} \models R(\bar{t})" /> となるのは <InlineMath math="\mathcal{M} \models R(\bar{t})" /> のとき、と定める。量化子を含まない文では、構成に関する帰納法により、<InlineMath math="\mathcal{H}" /> と <InlineMath math="\mathcal{M}" /> の真偽が一致する。よって <InlineMath math="\mathcal{H} \models \Gamma_g" /> である。<InlineMath math="\mathcal{H}" /> の元はすべて基礎項なので、<InlineMath math="\mathcal{H} \models \Gamma" /> となる。</p>
                <p>したがって、<InlineMath math="\Gamma" /> が充足不可能ならば <InlineMath math="\Gamma_g" /> も充足不可能で、コンパクト性定理（Theorem 5.3-1）により、有限部分で充足不可能なものがある。逆は上の同値から従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">基礎例は命題論理の式とみなせます。つまり、述語論理の反駁は、有限個の命題論理の式の反駁に帰着します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">単一化と導出</h2>
            <p className="leading-relaxed">次に、この探索を効率よく行う方法を述べます。原子論理式またはその否定を<b>リテラル</b>といい、リテラルの有限集合を<b>節（clause）</b>といいます。節は、その要素の選言の全称閉包を表します。要素のない<b>空節</b> <InlineMath math="\square_c" /> は矛盾を表します。基礎例を総当たりする代わりに、必要な代入だけを計算します。</p>

            <ContentBox type="definition" title="Definition 5.5-2 (単一化)">
                <p>変数に項を代入する操作 <InlineMath math="\theta" /> が、式の有限集合 <InlineMath math="E" /> に対して <InlineMath math="E\theta" /> を1つの式にするとき、<InlineMath math="\theta" /> を <InlineMath math="E" /> の<b>単一化子（unifier）</b>という。単一化子 <InlineMath math="\theta" /> で、どの単一化子 <InlineMath math="\tau" /> も <InlineMath math="\tau = \theta\lambda" /> と表せるものを<b>最汎単一化子（mgu、most general unifier）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-2 (単一化の計算)">
                <p><InlineMath math="P(x, f(y))" /> と <InlineMath math="P(a, z)" /> は、<InlineMath math="x \mapsto a" />、<InlineMath math="z \mapsto f(y)" /> で単一化でき、これが mgu である。<InlineMath math="x" /> と <InlineMath math="f(x)" /> は、どんな代入でも長さが異なるので単一化できない。</p>
            </ContentBox>
            <p className="leading-relaxed">単一化できるときは、いつも最も一般的な代入が存在します。</p>

            <ContentBox type="theorem" title="Theorem 5.5-2 (単一化定理)">
                <p>原子論理式の有限集合が単一化子をもてば、最汎単一化子をもつ。それは有限回の手順で求められる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>恒等代入 <InlineMath math="\theta_0" /> から始める。<InlineMath math="E\theta_k" /> が1つの式でなければ、2つの式が最初に異なる位置を見る。単一化子 <InlineMath math="\tau" /> があるので、そこに異なる関数記号や述語記号が並ぶことはない。よって一方は変数 <InlineMath math="v" /> で、他方の部分項を <InlineMath math="t" /> とすると <InlineMath math="v\tau = t\tau" /> である。<InlineMath math="t" /> が <InlineMath math="v" /> を含めば <InlineMath math="t\tau" /> は <InlineMath math="v\tau" /> より長くなるので、<InlineMath math="t" /> は <InlineMath math="v" /> を含まない。<InlineMath math="\theta_{k+1} = \theta_k \{ v \mapsto t \}" /> とする。</p>
                <p>任意の単一化子 <InlineMath math="\tau" /> で <InlineMath math="\tau = \theta_k \tau" /> が成り立つことを帰納法で示す。<InlineMath math="v\tau = t\tau" /> より <InlineMath math="\{ v \mapsto t \} \tau = \tau" /> なので、<InlineMath math="\theta_{k+1}\tau = \theta_k \tau = \tau" /> となる。各段で変数 <InlineMath math="v" /> が消えるので、手順は有限回で終わる。終了時の <InlineMath math="\theta_k" /> は単一化子で、<InlineMath math="\tau = \theta_k \tau" /> より最汎である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これを使って、2つの節から新しい節を作る規則を定めます。</p>

            <ContentBox type="definition" title="Definition 5.5-3 (導出)">
                <p>節 <InlineMath math="C_1, C_2" /> の変数を重ならないように付け替える。空でない <InlineMath math="L \subseteq C_1" />、<InlineMath math="K \subseteq C_2" /> をとり、<InlineMath math="L" /> の原子論理式と <InlineMath math="K" /> の否定を外した原子論理式の全体が mgu <InlineMath math="\theta" /> をもち、<InlineMath math="L" /> は肯定、<InlineMath math="K" /> は否定のリテラルだけからなる（または逆）とする。次の節を<b>導出節（resolvent）</b>といい、これを作る推論を<b>導出（resolution、融合）</b>という。</p>
                <BlockMath math="(C_1 \setminus L)\theta \cup (C_2 \setminus K)\theta" />
            </ContentBox>

            <ContentBox type="example" title="Example 5.5-3 (三段論法の反駁)">
                <p>「人はみな死ぬ」「ソクラテスは人である」から「ソクラテスは死ぬ」を導く。結論の否定を加えた節は <InlineMath math="\{\neg H(x), M(x)\}" />、<InlineMath math="\{H(s)\}" />、<InlineMath math="\{\neg M(s)\}" /> である。最初の2つから <InlineMath math="x \mapsto s" /> で <InlineMath math="\{M(s)\}" /> を得る。これと <InlineMath math="\{\neg M(s)\}" /> から空節を得る。</p>
            </ContentBox>
            <p className="leading-relaxed">この方法は、矛盾を見落とすことも、誤って導くこともありません。</p>

            <ContentBox type="theorem" title="Theorem 5.5-3 (導出原理の健全性と完全性)">
                <p>節の集合 <InlineMath math="S" /> が充足不可能であることと、<InlineMath math="S" /> から導出を有限回行って空節が得られることは同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>健全性を示す。<InlineMath math="C_1, C_2" /> を満たす構造では <InlineMath math="C_1\theta, C_2\theta" /> も満たされる。<InlineMath math="L\theta" /> と <InlineMath math="K\theta" /> は互いに否定である1つずつのリテラルなので、一方は偽である。偽である側の節は、残りのリテラルのどれかが真になる。よって導出節も満たされる。空節は満たされないので、空節が得られれば <InlineMath math="S" /> は充足不可能である。</p>
                <p>完全性を示す。エルブランの定理より、基礎例の有限集合 <InlineMath math="T" /> で充足不可能なものがある。まず <InlineMath math="T" /> から空節が導けることを、原子論理式の個数の帰納法で示す。<InlineMath math="0" /> 個なら <InlineMath math="T" /> は空節を含む。原子 <InlineMath math="p" /> を真と置き、<InlineMath math="p" /> を含む節を除いて残りから <InlineMath math="\neg p" /> を消すと、充足不可能で原子の少ない集合になる。帰納法の仮定の導出に <InlineMath math="\neg p" /> を戻すと、<InlineMath math="T" /> から空節か <InlineMath math="\{\neg p\}" /> が得られる。<InlineMath math="p" /> を偽と置けば、空節か <InlineMath math="\{p\}" /> が得られる。最後に2つを導出すればよい。</p>
                <p>次に持ち上げる。基礎節の <InlineMath math="D_1 = C_1\tau_1" />、<InlineMath math="D_2 = C_2\tau_2" /> を原子 <InlineMath math="A" /> で導出するとき、<InlineMath math="L" /> を <InlineMath math="\tau_1" /> で <InlineMath math="A" /> になるリテラル全体、<InlineMath math="K" /> を <InlineMath math="\tau_2" /> で <InlineMath math="\neg A" /> になるもの全体とする。<InlineMath math="\tau = \tau_1 \cup \tau_2" /> は単一化子なので、mgu <InlineMath math="\theta" /> で <InlineMath math="\tau = \theta\lambda" /> と書ける。この導出節に <InlineMath math="\lambda" /> を施すと、<InlineMath math="D_1, D_2" /> の導出節になる。よって帰納的に、<InlineMath math="T" /> の導出の各節は、<InlineMath math="S" /> から導かれる節の基礎例である。基礎例が空節である節は、空節である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">充足不可能な場合は、いつか必ず空節が見つかります。充足可能な場合には、探索が終わらないこともあります。</p>

            <ContentBox type="remark" title="論理プログラミング">
                <p>妥当でない式に対しては手順が止まらないことがあり、これは一階述語論理の決定不可能性（チャーチの定理）と合っています。節を「肯定のリテラルが高々1つ」のホーン節に制限すると、導出は効率のよい計算になります。論理プログラミング言語 Prolog は、この考えに基づいています。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§5.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>全称の文の集合の充足不可能性は、有限個の基礎例の充足不可能性に帰着する。</li>
                    <li>単一化できる式の集合は、最汎単一化子をもつ。</li>
                    <li>導出原理は、反駁について健全かつ完全である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
