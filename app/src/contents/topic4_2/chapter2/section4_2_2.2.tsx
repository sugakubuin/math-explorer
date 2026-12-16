import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';
import Figure from '../../../components/content/Figure';
import { Fig2_2_1, Fig2_2_2 } from '../figures/Figures';

export default function FundamentalGroupAndCoveringReview() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">モノドロミー定理は、解析接続の背後に位相的な構造があることを示しました。本節では、位相幾何学の基本群と被覆空間を、複素解析で使う例を中心に復習します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">穴を何周するかを区別するという考えは、位相幾何学で基本群として整理されています。また、多価関数の値の重なりは、被覆空間という図形として表せます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">基本群</h2>
            <p className="leading-relaxed">位相空間 <InlineMath math="X" /> の点 <InlineMath math="x_0" /> を始点かつ終点とする道をループといいます。端点を固定したホモトピーを道ホモトピーと呼びます。</p>

            <ContentBox type="definition" title="Definition 2.2-1 (基本群)">
                <p><InlineMath math="x_0" /> を基点とするループの道ホモトピー類全体は、道の連結を積として群になる。これを<b>基本群（fundamental group）</b>といい、<InlineMath math="\pi_1(X, x_0)" /> と書く。弧状連結で <InlineMath math="\pi_1" /> が自明な空間を<b>単連結（simply connected）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-1 (平面領域の基本群)">
                <p><InlineMath math="\mathbb{C}" /> と円板 <InlineMath math="\mathbb{D}" /> は凸なので単連結である。<InlineMath math="\mathbb{C} \setminus \{0\}" /> は単位円周に変形できるので <InlineMath math="\pi_1 \cong \mathbb{Z}" /> で、ループの類は原点のまわりの回転数で決まる。2点を除いた平面は2つの円周を1点で貼り合わせた図形に変形できるので、ファン・カンペンの定理（3-13 位相幾何学 の Theorem 4.2-1）より、<InlineMath math="\pi_1" /> は2つの生成元をもつ自由群である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-1" caption={<>2 点を除いた平面の基本群の生成元。</>}>
                <Fig2_2_1 />
            </Figure>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">被覆空間と持ち上げ</h2>

            <ContentBox type="definition" title="Definition 2.2-2 (被覆写像)">
                <p>連続な全射 <InlineMath math="p : \widetilde{X} \to X" /> で、各 <InlineMath math="x \in X" /> が次の性質をもつ開近傍 <InlineMath math="U" /> をもつものを<b>被覆写像（covering map）</b>という。性質: <InlineMath math="p^{-1}(U)" /> は互いに交わらない開集合の和で、各々は <InlineMath math="p" /> により <InlineMath math="U" /> に同相に写る。<InlineMath math="\widetilde{X}" /> を<b>被覆空間（covering space）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-2 (指数関数とべき関数)">
                <p><InlineMath math="\exp : \mathbb{C} \to \mathbb{C} \setminus \{0\}" /> は被覆写像である。円板 <InlineMath math="U" /> が <InlineMath math="0" /> を含まなければ、<InlineMath math="\exp^{-1}(U)" /> は <InlineMath math="2\pi i" /> ずつ平行移動した無限個の開集合に分かれる。<InlineMath math="z \mapsto z^n" /> は <InlineMath math="\mathbb{C} \setminus \{0\}" /> から自身への <InlineMath math="n" /> 重の被覆である。</p>
            </ContentBox>

            <Figure label="Figure 2.2-2" caption={<>指数関数による被覆。</>}>
                <Fig2_2_2 />
            </Figure>
            <p className="leading-relaxed"><InlineMath math="z \mapsto z^n" /> を平面全体で考えると、原点では局所同相でないため被覆になりません。分岐する点を除くことが必要です。被覆写像の最も大切な性質は、道を持ち上げられることです。</p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (道の持ち上げ)">
                <p><InlineMath math="p : \widetilde{X} \to X" /> を被覆写像、<InlineMath math="\gamma" /> を <InlineMath math="X" /> の道、<InlineMath math="p(\widetilde{x}_0) = \gamma(0)" /> とする。このとき道 <InlineMath math="\widetilde{\gamma}" /> で</p>
                <BlockMath math="\begin{aligned} p \circ \widetilde{\gamma} &= \gamma, \\ \widetilde{\gamma}(0) &= \widetilde{x}_0 \end{aligned}" />
                <p>を満たすものがただ1つ存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>ルベーグ数の補題より、分割 <InlineMath math="0 = t_0 < \cdots < t_n = 1" /> を、各 <InlineMath math="\gamma([t_k, t_{k+1}])" /> が定義の性質をもつ開集合 <InlineMath math="U_k" /> に含まれるように選べる。<InlineMath math="\widetilde{\gamma}" /> が <InlineMath math="[0, t_k]" /> まで定まったとする。<InlineMath math="\widetilde{\gamma}(t_k)" /> を含む <InlineMath math="p^{-1}(U_k)" /> の成分 <InlineMath math="V" /> をとり、<InlineMath math="[t_k, t_{k+1}]" /> では <InlineMath math="(p|_V)^{-1} \circ \gamma" /> と定める。像は連結だから <InlineMath math="V" /> から出られず、他の選び方はない。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">同じ方法でホモトピーも持ち上がり、道ホモトピックな道の持ち上げは同じ終点をもちます。さらに次の判定法があります（3-13 位相幾何学 の Theorem 6.3-1）。局所弧状連結で単連結な空間 <InlineMath math="Y" /> からの連続写像 <InlineMath math="f : Y \to X" /> は、1点の行き先を指定すれば、一意に <InlineMath math="\widetilde{X}" /> へ持ち上がります。複素解析では、持ち上げは自動的に正則になります。</p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (正則な持ち上げ)">
                <p><InlineMath math="D" /> を単連結領域、<InlineMath math="f \in \mathcal{O}(D)" /> は零点をもたないとする。連続な <InlineMath math="g : D \to \mathbb{C}" /> が</p>
                <BlockMath math="e^{g} = f" />
                <p>を満たせば、<InlineMath math="g" /> は正則である。そのような <InlineMath math="g" /> は存在する。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>存在は、被覆 <InlineMath math="\exp" /> への <InlineMath math="f : D \to \mathbb{C} \setminus \{0\}" /> の持ち上げである。<InlineMath math="a \in D" /> の近くで <InlineMath math="\exp" /> には正則な局所逆写像 <InlineMath math="L" /> があり、<InlineMath math="L(f(a)) = g(a)" /> と選べる。<InlineMath math="g" /> の連続性より <InlineMath math="a" /> の近くで <InlineMath math="g = L \circ f" /> なので正則である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">これは Corollary 2.1-2 の位相的な別証明になっています。解析接続と道の持ち上げは、同じ現象の2つの表現です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">普遍被覆</h2>
            <p className="leading-relaxed">被覆の中で、最も「ほどけた」ものが単連結な被覆です。</p>

            <ContentBox type="definition" title="Definition 2.2-3 (普遍被覆と被覆変換)">
                <p><InlineMath math="\widetilde{X}" /> が単連結である被覆 <InlineMath math="p : \widetilde{X} \to X" /> を<b>普遍被覆（universal covering）</b>という。同相写像 <InlineMath math="\varphi : \widetilde{X} \to \widetilde{X}" /> で</p>
                <BlockMath math="p \circ \varphi = p" />
                <p>を満たすものを<b>被覆変換（deck transformation）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (穴あき円板の普遍被覆)">
                <p>上半平面 <InlineMath math="\mathbb{H} = \{\mathrm{Im}\,\tau > 0\}" /> から穴あき円板 <InlineMath math="\mathbb{D}^* = \mathbb{D} \setminus \{0\}" /> への写像 <InlineMath math="p(\tau) = e^{2\pi i\tau}" /> は普遍被覆である。被覆変換は <InlineMath math="\tau \mapsto \tau + n" />（<InlineMath math="n" /> は整数）で、被覆変換群は <InlineMath math="\mathbb{Z} \cong \pi_1(\mathbb{D}^*)" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">一般に、局所的に弧状連結かつ半局所単連結な連結空間は普遍被覆をもち、その被覆変換群は基本群と同型です（3-13 位相幾何学 の Theorem 7.2-2、Theorem 7.1-2）。領域やリーマン面はこの条件を満たします。</p>

            <ContentBox type="example" title="Example 2.2-4 (トーラスの普遍被覆)">
                <p>格子 <InlineMath math="\Lambda = \mathbb{Z} + \mathbb{Z}i" /> に対し、商写像 <InlineMath math="\mathbb{C} \to \mathbb{C}/\Lambda" /> は普遍被覆である。被覆変換は <InlineMath math="\Lambda" /> の元による平行移動で、基本群は <InlineMath math="\mathbb{Z}^2" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="ガロア理論との類似">
                <p>被覆空間の中間にある被覆は、基本群の部分群と対応します。これは体の拡大とガロア群の対応にそっくりです。実際、コンパクトリーマン面の有理型関数体の有限次拡大は、分岐を許した被覆に対応します。位相、解析、代数が同じ構造を共有していることが、リーマン面の理論の魅力です。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>基本群はループのホモトピー類の群である（Definition 2.2-1）。</li>
                    <li>被覆写像では道が一意に持ち上がる（Theorem 2.2-1）。</li>
                    <li>正則関数の指数写像による持ち上げは正則である（Proposition 2.2-1）。</li>
                    <li>普遍被覆の被覆変換群は基本群に同型である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
