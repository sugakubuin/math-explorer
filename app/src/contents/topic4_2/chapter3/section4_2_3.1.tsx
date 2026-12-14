import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function RiemannSurfaceDefinition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前章で作った芽の空間は、各点の近くが平面の開集合と同じ形をしていました。この性質を取り出して公理にしたものがリーマン面です。本節では定義と基本例を与え、その上で正則関数を考えられることを確かめます。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">曲面の全体を1つの複素座標で表すことは、一般にはできません。そこで、地図帳のように局所的な座標をたくさん用意し、重なる部分では座標どうしが正則に移り変わることを要求します。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">局所座標と適合条件</h2>
            <p className="leading-relaxed">曲面上の点を複素数で表すための道具を用意します。</p>

            <ContentBox type="definition" title="Definition 3.1-1 (チャートと複素アトラス)">
                <p>位相空間 <InlineMath math="X" /> の開集合 <InlineMath math="U" /> から <InlineMath math="\mathbb{C}" /> の開集合への同相写像 <InlineMath math="\varphi" /> の組 <InlineMath math="(U, \varphi)" /> を<b>チャート（chart）</b>、または局所座標という。2つのチャートが<b>適合する</b>とは、重なりが空であるか、座標変換</p>
                <BlockMath math="\psi \circ \varphi^{-1} : \varphi(U \cap V) \to \psi(U \cap V)" />
                <p>が正則であることをいう。<InlineMath math="X" /> を覆い、どの2つも適合するチャートの族を<b>複素アトラス（complex atlas）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-1 (平面の2つの座標)">
                <p><InlineMath math="\mathbb{C}" /> では恒等写像 <InlineMath math="z" /> だけで1つのアトラスになる。上半平面上の <InlineMath math="w = z^2" /> はチャートで、座標変換 <InlineMath math="z \mapsto z^2" /> とその逆 <InlineMath math="\sqrt{w}" /> はともに正則なので恒等写像と適合する。一方 <InlineMath math="\varphi(z) = \overline{z}" /> は恒等写像と適合しない。</p>
            </ContentBox>
            <p className="leading-relaxed">適合するチャートをすべて加えた極大なアトラスを、<b>複素構造（complex structure）</b>といいます。</p>

            <ContentBox type="definition" title="Definition 3.1-2 (リーマン面)">
                <p>複素構造をもつ連結なハウスドルフ空間を<b>リーマン面（Riemann surface）</b>という。複素1次元多様体ともいう。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-2 (領域と芽の空間)">
                <p><InlineMath math="\mathbb{C}" /> の領域は、恒等写像をチャートとするリーマン面である。Definition 2.3-3 の成分 <InlineMath math="X" /> は、シート上の射影 <InlineMath math="p" /> をチャートとするリーマン面で、座標変換は恒等写像である。</p>
            </ContentBox>
            <p className="leading-relaxed">定義に可算基の条件を含めていませんが、連結なリーマン面は自動的に可算基をもつことが知られています（ラドーの定理）。次の例は、本講義で繰り返し現れます。<b>格子（lattice）</b>とは、実数上1次独立な <InlineMath math="\omega_1, \omega_2" /> による <InlineMath math="\Lambda = \mathbb{Z}\omega_1 + \mathbb{Z}\omega_2" /> のことです。</p>

            <ContentBox type="proposition" title="Proposition 3.1-1 (複素トーラス)">
                <p>格子 <InlineMath math="\Lambda" /> による商空間 <InlineMath math="\mathbb{C}/\Lambda" /> は、コンパクトなリーマン面である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>商写像を <InlineMath math="\pi" /> とする。<InlineMath math="\pi" /> は開写像で、閉平行四辺形 <InlineMath math="\{s\omega_1 + t\omega_2 : s, t \in [0,1]\}" /> の像が全体だから、<InlineMath math="\mathbb{C}/\Lambda" /> はコンパクトかつ連結である。<InlineMath math="\Lambda" /> は離散なので、<InlineMath math="\displaystyle \delta = \min_{\omega \in \Lambda \setminus \{0\}} |\omega| > 0" /> がある。半径 <InlineMath math="\delta/2" /> 未満の円板 <InlineMath math="V" /> 上で <InlineMath math="\pi" /> は単射なので、<InlineMath math="(\pi|_V)^{-1}" /> がチャートになる。2つのチャートの座標変換は、重なりの各連結成分で <InlineMath math="z \mapsto z + \omega" />（<InlineMath math="\omega \in \Lambda" />）だから正則である。ハウスドルフ性は、<InlineMath math="\pi(a) \ne \pi(b)" /> のとき <InlineMath math="a" /> と <InlineMath math="b + \Lambda" /> の距離が正であることから従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">位相的には <InlineMath math="\mathbb{C}/\Lambda" /> はドーナツの表面です。格子の形が違うと、同じ位相でも複素構造が異なる場合があります。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">具体例がそろったので、曲面の上で関数を考えます。平面の場合の定義を、座標を通して移すだけです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲面上の正則関数</h2>
            <p className="leading-relaxed">座標変換が正則なので、「正則」という性質は座標の選び方によりません。</p>

            <ContentBox type="definition" title="Definition 3.1-3 (正則関数と正則写像)">
                <p>リーマン面の間の連続写像 <InlineMath math="f : X \to Y" /> が、任意のチャート <InlineMath math="\varphi, \psi" /> に対して <InlineMath math="\psi \circ f \circ \varphi^{-1}" /> が正則となるとき、<InlineMath math="f" /> を<b>正則写像（holomorphic map）</b>という。<InlineMath math="Y = \mathbb{C}" /> の場合を<b>正則関数</b>という。逆も正則な全単射を<b>双正則写像（biholomorphism）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.1-3 (トーラス上の関数)">
                <p><InlineMath math="\mathbb{C}/\Lambda" /> 上の関数は、<InlineMath math="\Lambda" /> を周期にもつ <InlineMath math="\mathbb{C}" /> 上の関数 <InlineMath math="F" /> と同じである。<InlineMath math="F" /> が正則なら対応する関数も正則である。また <InlineMath math="z \mapsto 2z" /> は <InlineMath math="2\Lambda \subset \Lambda" /> なので正則写像 <InlineMath math="\mathbb{C}/\Lambda \to \mathbb{C}/\Lambda" /> を定める。</p>
            </ContentBox>
            <p className="leading-relaxed">定義が実際にチャートの選び方によらないことを確認します。</p>

            <ContentBox type="proposition" title="Proposition 3.1-2 (座標によらないこと)">
                <p><InlineMath math="f : X \to Y" /> が、<InlineMath math="X" /> と <InlineMath math="Y" /> を覆うあるチャートの組について正則な表示をもてば、すべての適合するチャートについて正則な表示をもつ。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>別のチャート <InlineMath math="\varphi_1, \psi_1" /> に対し、各点の近くで</p>
                <BlockMath math="\begin{aligned} \psi_1 \circ f \circ \varphi_1^{-1} &= (\psi_1 \circ \psi^{-1}) \circ (\psi \circ f \circ \varphi^{-1}) \\ &\quad \circ (\varphi \circ \varphi_1^{-1}) \end{aligned}" />
                <p>と分解できる。3つの因子はすべて正則だから、合成も正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">平面で成り立った局所的な性質は、そのまま曲面に移ります。代表が一致の定理です。</p>

            <ContentBox type="theorem" title="Theorem 3.1-1 (リーマン面の一致の定理)">
                <p><InlineMath math="X, Y" /> をリーマン面、<InlineMath math="f, g : X \to Y" /> を正則写像とする。<InlineMath math="\{x : f(x) = g(x)\}" /> が集積点をもてば、次が成り立つ。</p>
                <BlockMath math="f = g" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="E" /> を、ある近傍で <InlineMath math="f = g" /> となる点の全体とする。<InlineMath math="E" /> は開集合である。集積点 <InlineMath math="a" /> では <InlineMath math="f(a) = g(a)" /> で、<InlineMath math="a" /> と <InlineMath math="f(a)" /> のチャートで表示すると Theorem 1.1-1 より <InlineMath math="a" /> の近傍で <InlineMath math="f = g" /> となる。よって <InlineMath math="E" /> は空でない。<InlineMath math="b" /> が <InlineMath math="E" /> の閉包に属すれば、<InlineMath math="b" /> も一致する点の集積点なので、同じ理由で <InlineMath math="b \in E" /> である。<InlineMath math="X" /> は連結だから <InlineMath math="E = X" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="何が移り、何が移らないか">
                <p>正則性、零点の位数、孤立特異点の種類は、座標によらないので曲面上で意味をもちます。一方、導関数の値 <InlineMath math="f'(a)" /> や留数は、座標を替えると変化します。第9章では、座標によらない留数をもつ対象として微分形式を導入します。</p>
            </ContentBox>
            <p className="leading-relaxed">局所座標と、座標の取り替えが正則であるという2つの約束から、曲面の上の関数論が始まります。</p>

            <ContentBox type="note" title="§3.1 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>リーマン面は、座標変換が正則なアトラスをもつ連結ハウスドルフ空間である（Definition 3.1-2）。</li>
                    <li>複素トーラス <InlineMath math="\mathbb{C}/\Lambda" /> はコンパクトなリーマン面である（Proposition 3.1-1）。</li>
                    <li>正則性はチャートによらず、一致の定理が成り立つ（Proposition 3.1-2、Theorem 3.1-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
