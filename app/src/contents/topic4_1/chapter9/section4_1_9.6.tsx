import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function FredholmOperatorsIndex() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">前節の <InlineMath math="I - T" /> の性質を抽象化したのがフレドホルム作用素です。核と余核の次元の差である指数は、小さな摂動で変わらない整数で、解析学と幾何学をつなぐ量になります。以下、<InlineMath math="X, Y, Z" /> はバナッハ空間とします。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フレドホルム作用素</h2>
            <p className="leading-relaxed">方程式 <InlineMath math="Tx = y" /> の「解の自由度」と「解けるための条件の数」がともに有限な作用素を考えます。</p>

            <ContentBox type="definition" title="Definition 9.6-1 (フレドホルム作用素と指数)">
                <p><InlineMath math="T \in B(X,Y)" /> が、<InlineMath math="\dim\mathrm{Ker}\,T < \infty" /> かつ <InlineMath math="\dim(Y/\mathrm{Ran}\,T) < \infty" /> を満たすとき<b>フレドホルム作用素（Fredholm operator）</b>という。次の整数を <InlineMath math="T" /> の<b>指数（index）</b>という。</p>
                <BlockMath math="\mathrm{ind}\,T = \dim\mathrm{Ker}\,T - \dim(Y/\mathrm{Ran}\,T)" />
                <p><InlineMath math="\dim(Y/\mathrm{Ran}\,T)" /> を余核の次元という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 9.6-1 (シフト作用素)">
                <p>右シフト <InlineMath math="S_r" /> は核が <InlineMath math="\{0\}" />、余核が1次元なので指数 <InlineMath math="-1" />、左シフト <InlineMath math="S_l" /> は指数 <InlineMath math="1" /> である。<InlineMath math="S_r^n" /> の指数は <InlineMath math="-n" /> である。有限次元の <InlineMath math="T : X \to Y" /> の指数は <InlineMath math="\dim X - \dim Y" /> である。</p>
            </ContentBox>
            <p className="leading-relaxed">余核が有限次元なら、値域は自動的に閉になります。</p>

            <ContentBox type="proposition" title="Proposition 9.6-1 (値域の閉性)">
                <p><InlineMath math="T \in B(X,Y)" /> の余核が有限次元ならば、<InlineMath math="\mathrm{Ran}\,T" /> は閉である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>有限次元部分空間 <InlineMath math="F \subset Y" /> で <InlineMath math="Y = \mathrm{Ran}\,T \oplus F" />（代数的直和）となるものをとる。<InlineMath math="\tilde{T} : X/\mathrm{Ker}\,T \times F \to Y" />、<InlineMath math="([x], f) \mapsto Tx + f" /> はバナッハ空間の間の有界な全単射なので、有界逆定理より同型である。<InlineMath math="\mathrm{Ran}\,T" /> は閉集合 <InlineMath math="X/\mathrm{Ker}\,T \times \{0\}" /> の像なので閉である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">アトキンソンの定理</h2>
            <p className="leading-relaxed">フレドホルム性は、「コンパクト作用素を除いて可逆」ということと同じです。</p>

            <ContentBox type="theorem" title="Theorem 9.6-1 (アトキンソンの定理)">
                <p><InlineMath math="T \in B(X,Y)" /> がフレドホルムであることは、<InlineMath math="S \in B(Y,X)" /> があって</p>
                <BlockMath math="\begin{aligned} ST &= I_X - K_1, \\ TS &= I_Y - K_2 \end{aligned}" />
                <p>（<InlineMath math="K_1, K_2" /> はコンパクト）となることと同値である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="T" /> がフレドホルムとする。有限次元の <InlineMath math="\mathrm{Ker}\,T" /> は閉補空間 <InlineMath math="X_1" /> をもつ（基底の双対汎関数をハーン＝バナッハの定理で拡張すれば射影が作れる）。<InlineMath math="\mathrm{Ran}\,T" /> は閉で、有限次元の補空間 <InlineMath math="F" /> をもつ。<InlineMath math="T : X_1 \to \mathrm{Ran}\,T" /> は同型である。<InlineMath math="S" /> を <InlineMath math="\mathrm{Ran}\,T" /> 上で逆写像、<InlineMath math="F" /> 上で <InlineMath math="0" /> とすれば、<InlineMath math="I - ST" /> は <InlineMath math="\mathrm{Ker}\,T" /> への射影、<InlineMath math="I - TS" /> は <InlineMath math="F" /> への射影で、ともに有限階である。</p>
                <p>逆に <InlineMath math="S" /> があるとする。<InlineMath math="\mathrm{Ker}\,T \subset \mathrm{Ker}(I - K_1)" /> は有限次元である。また <InlineMath math="\mathrm{Ran}\,T \supset \mathrm{Ran}(I - K_2)" /> で、右辺は閉で余次元が有限である（Theorem 9.5-1、Theorem 9.5-3）。よって余核は有限次元である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">証明から、<InlineMath math="S" /> は有限階の誤差で選べることもわかります。<InlineMath math="S" /> を <InlineMath math="T" /> の<b>パラメトリックス（parametrix）</b>といいます。<InlineMath math="K(X)" /> を法とした商で考えると、この定理はフレドホルム性が商代数での可逆性であることを述べています。</p>

            <ContentBox type="example" title={<span>Example 9.6-2 (<InlineMath math="I - T" />)</span>}>
                <p><InlineMath math="T" /> がコンパクトならば <InlineMath math="I - T" /> はフレドホルムであり、Theorem 9.5-3 (3) より指数は <InlineMath math="0" /> である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">指数の性質</h2>
            <p className="leading-relaxed">指数の基本性質は、合成に対する加法性です。</p>

            <ContentBox type="theorem" title="Theorem 9.6-2 (指数の加法性)">
                <p><InlineMath math="T \in B(X,Y)" />、<InlineMath math="U \in B(Y,Z)" /> がフレドホルムならば <InlineMath math="UT" /> もフレドホルムで、次が成り立つ。</p>
                <BlockMath math="\mathrm{ind}(UT) = \mathrm{ind}\,U + \mathrm{ind}\,T" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>次の列は完全系列である。</p>
                <BlockMath math="\begin{aligned} 0 &\to \mathrm{Ker}\,T \to \mathrm{Ker}\,UT \xrightarrow{T} \mathrm{Ker}\,U \\ &\to Y/\mathrm{Ran}\,T \xrightarrow{U} Z/\mathrm{Ran}\,UT \\ &\to Z/\mathrm{Ran}\,U \to 0 \end{aligned}" />
                <p>3番目から4番目の矢印は <InlineMath math="y \mapsto y + \mathrm{Ran}\,T" /> である。各点での完全性は直接確かめられる。有限次元の完全系列では次元の交代和が <InlineMath math="0" /> なので、<InlineMath math="\mathrm{Ker}\,UT" /> と余核の有限次元性と指数の等式を得る。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">次に、指数が摂動で変わらないことを示します。</p>

            <ContentBox type="theorem" title="Theorem 9.6-3 (指数の不変性)">
                <p><InlineMath math="T \in B(X,Y)" /> をフレドホルム作用素とする。</p>
                <p>(1) 十分小さい <InlineMath math="\|A\|" /> の <InlineMath math="A \in B(X,Y)" /> に対し、<InlineMath math="T + A" /> はフレドホルムで</p>
                <BlockMath math="\mathrm{ind}(T+A) = \mathrm{ind}\,T" />
                <p>である。</p>
                <p>(2) コンパクトな <InlineMath math="K" /> に対し、<InlineMath math="T + K" /> はフレドホルムで</p>
                <BlockMath math="\mathrm{ind}(T+K) = \mathrm{ind}\,T" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>(1) Theorem 9.6-1 の <InlineMath math="S" /> を有限階の誤差で選ぶ。<InlineMath math="\|SA\| < 1" /> ならば <InlineMath math="I + SA" /> は可逆である（Theorem 3.2-2）。<InlineMath math="S(T+A) = (I + SA) - K_1" /> より、<InlineMath math="(I+SA)^{-1}S" /> はコンパクトな誤差を除いて <InlineMath math="T+A" /> の左逆である。右逆も <InlineMath math="S(I + AS)^{-1}" /> で同様に得られ、2つはコンパクト作用素の差しかないので <InlineMath math="T+A" /> はフレドホルムである。指数は、<InlineMath math="\mathrm{ind}\,S + \mathrm{ind}\,T = \mathrm{ind}(I - K_1) = 0" /> と同様に</p>
                <BlockMath math="\begin{aligned} &\mathrm{ind}\,S + \mathrm{ind}(T+A) \\ &\quad = \mathrm{ind}\bigl((I+SA) - K_1\bigr) = 0 \end{aligned}" />
                <p>となる。右辺は、可逆な <InlineMath math="I + SA" /> とコンパクト摂動の積 <InlineMath math="(I+SA)(I - (I+SA)^{-1}K_1)" /> の指数で、Theorem 9.6-2 と Example 9.6-2 より <InlineMath math="0" /> である。</p>
                <p>(2) <InlineMath math="S" /> は <InlineMath math="T + K" /> のパラメトリックスでもあるので、<InlineMath math="T+K" /> はフレドホルムである。<InlineMath math="S(T+K) = I - K_1 + SK" /> の指数は <InlineMath math="0" /> なので、<InlineMath math="\mathrm{ind}(T+K) = -\mathrm{ind}\,S = \mathrm{ind}\,T" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">したがって、指数はフレドホルム作用素の集合の各連結成分で一定です。</p>

            <ContentBox type="example" title="Example 9.6-3 (指数による非可解性)">
                <p>指数 <InlineMath math="-1" /> の右シフトは、どんなコンパクト作用素を加えても可逆にならない。可逆作用素の指数は <InlineMath math="0" /> だからである。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="指数定理への道">
                <p>指数は摂動で不変な整数なので、作用素の細部によらず、背後の幾何学的な構造で決まると期待されます。テプリッツ作用素の指数は表象の回転数の符号を変えたものになり、コンパクト多様体上の楕円型微分作用素の指数は位相不変量で表されます（<b>アティヤ＝シンガーの指数定理</b>）。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§9.6 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>核と余核が有限次元の作用素をフレドホルム作用素という（Definition 9.6-1）。</li>
                    <li>フレドホルム性は、コンパクト作用素を除いた可逆性と同値である（Theorem 9.6-1）。</li>
                    <li>指数は合成で加法的で、小さな摂動とコンパクト摂動で不変である（Theorem 9.6-2、Theorem 9.6-3）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
