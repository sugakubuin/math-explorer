import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function ConstantRankTheorem() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">微分が同型でない場合でも、階数が周囲で一定ならば、写像は座標をうまく選ぶと射影と埋め込みの合成という単純な形になります。これが定ランク定理です。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">線形写像は、基底をうまく選べば、階数だけで決まる単純な行列になります。滑らかな写像にも、点の近くで同じような標準の形があるかを考えます。</p>
            <p className="leading-relaxed">これが本節の定ランク定理の内容です。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">階数・はめ込み・沈め込み</h2>

            <ContentBox type="definition" title="Definition 3.2-1 (階数・はめ込み・沈め込み)">
                <p>線形写像 <InlineMath math="dF_p" /> の階数を、<InlineMath math="F" /> の <InlineMath math="p" /> における<b>階数（rank）</b>という。すべての点で <InlineMath math="dF_p" /> が単射な滑らかな写像を<b>はめ込み（immersion）</b>、すべての点で全射なものを<b>沈め込み（submersion）</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.2-1 (曲線と射影)">
                <p><InlineMath math="t \mapsto (t^2, t^3)" /> は <InlineMath math="t = 0" /> で微分が <InlineMath math="0" /> なので、はめ込みではない。直積からの射影 <InlineMath math="M \times N \to M" /> は沈め込みである。曲線 <InlineMath math="t \mapsto (\cos t, \sin t)" /> ははめ込みである。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">はめ込みは接ベクトルをつぶさない写像、沈め込みはすべての方向が像に現れる写像です。どちらも点ごとの条件ですが、近くの点でも保たれます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">定ランク定理</h2>

            <ContentBox type="theorem" title="Theorem 3.2-1 (定ランク定理)">
                <p><InlineMath math="M" /> を <InlineMath math="m" /> 次元、<InlineMath math="N" /> を <InlineMath math="n" /> 次元とし、<InlineMath math="F : M \to N" /> の階数が <InlineMath math="p" /> の近傍で一定値 <InlineMath math="r" /> とする。このとき <InlineMath math="p" /> と <InlineMath math="F(p)" /> の局所座標で、<InlineMath math="F" /> が次の形になるものがある。</p>
                <BlockMath math="(x^1, \ldots, x^m) \mapsto (x^1, \ldots, x^r, 0, \ldots, 0)" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>座標で考えて、<InlineMath math="F" /> は <InlineMath math="0" /> の近くから <InlineMath math="\mathbb{R}^n" /> への写像で <InlineMath math="F(0) = 0" /> とする。座標の順番を入れ替え、<InlineMath math="DF(0)" /> の左上の <InlineMath math="r" /> 次小行列は正則としてよい。変数を <InlineMath math="(x,y) \in \mathbb{R}^r \times \mathbb{R}^{m-r}" />、成分を <InlineMath math="F = (Q, R)" /> と分ける。<InlineMath math="\varphi(x,y) = (Q(x,y), y)" /> の微分は正則なので、Theorem 3.1-1 より局所微分同相である。<InlineMath math="u = Q(x,y)" /> を新しい座標にすると</p>
                <BlockMath math="F \circ \varphi^{-1}(u,y) = (u, \tilde{R}(u,y))" />
                <p>の形になる。この写像の階数も <InlineMath math="r" /> で、左の <InlineMath math="r" /> 列がすでに独立なので、<InlineMath math="\partial\tilde{R}/\partial y = 0" /> である。原点中心の立方体に制限すれば、<InlineMath math="\tilde{R}(u,y) = S(u)" /> と <InlineMath math="u" /> だけの関数になる。<InlineMath math="\psi(u,v) = (u, v - S(u))" /> は原点の近くの微分同相写像で</p>
                <BlockMath math="\psi \circ F \circ \varphi^{-1}(u,y) = (u, 0)" />
                <p>となる。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">定理の意味は、非線形の写像でも、座標を取り替えると線形な形になるということです。そのため、局所的な性質は、線形代数の知識だけで調べられます。</p>
            <p className="leading-relaxed">証明では逆関数定理を使って、新しい座標を構成します。新しい座標は、写像の成分のうち独立なものをそのまま座標に採用し、残りを補って作ります。こうすると、写像の式が自明な形になります。はめ込みと沈め込みの場合は、この特別な場合です。階数が一定という仮定が本質的であることは、後の例で確かめます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">はめ込みと沈め込みの標準形</h2>
            <p className="leading-relaxed">階数が最大である場合には、階数が一定という仮定は自動的に満たされます。</p>

            <ContentBox type="corollary" title="Corollary 3.2-1 (標準形)">
                <p>(1) はめ込みは、局所的に <InlineMath math="x \mapsto (x, 0)" /> の形になる。</p>
                <p>(2) 沈め込みは、局所的に <InlineMath math="(x,y) \mapsto x" /> の形になる。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="dF_p" /> の階数が <InlineMath math="m" /> または <InlineMath math="n" /> という最大値のとき、ある最大次数の小行列式が <InlineMath math="0" /> でない。連続性よりこれは近くでも <InlineMath math="0" /> でないので、階数は近傍で一定である。Theorem 3.2-1 を <InlineMath math="r = m" />、<InlineMath math="r = n" /> の場合に適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">沈め込みの標準形から、2つの便利な性質が従います。</p>

            <ContentBox type="corollary" title="Corollary 3.2-2 (局所切断)">
                <p>沈め込み <InlineMath math="F : M \to N" /> は開写像である。また各 <InlineMath math="p" /> に対し、<InlineMath math="F(p)" /> の近傍 <InlineMath math="V" /> と滑らかな <InlineMath math="s : V \to M" /> で、<InlineMath math="F \circ s = \mathrm{id}_V" />、<InlineMath math="s(F(p)) = p" /> となるものがある。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Corollary 3.2-1 (2) の座標で、<InlineMath math="F" /> は射影である。射影は開写像であり、<InlineMath math="p" /> の座標を <InlineMath math="(x_0,y_0)" /> とすれば <InlineMath math="s(x) = (x, y_0)" /> が求める写像である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">階数が一定でないと、標準形にできないことがあります。</p>

            <ContentBox type="example" title="Example 3.2-2 (階数が変わる写像)">
                <p><InlineMath math="F(x,y) = (x, xy)" /> のヤコビ行列は、<InlineMath math="x \ne 0" /> で階数 <InlineMath math="2" />、<InlineMath math="x = 0" /> で階数 <InlineMath math="1" /> である。直線 <InlineMath math="x = 0" /> 全体が原点につぶれ、原点の近くでは定ランク定理の形にならない。</p>
            </ContentBox>
            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="線形代数との対応">
                <p>階数 <InlineMath math="r" /> の行列は、両側から正則行列を掛けて、左上が単位行列で残りが <InlineMath math="0" /> の形にできました。定ランク定理は、これを非線形な写像に拡張したものです。正則行列の役割を、局所微分同相写像が果たします。</p>
            </ContentBox>
            <p className="leading-relaxed">標準形を使うと、像や逆像がどんな図形になるかが一目でわかります。次節と次々節では、それぞれ像と逆像の立場から部分多様体を調べます。</p>

            <ContentBox type="note" title="§3.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>微分が単射な写像がはめ込み、全射な写像が沈め込みである（Definition 3.2-1）。</li>
                    <li>階数一定の写像は、局所座標で標準形になる（Theorem 3.2-1）。</li>
                    <li>沈め込みは開写像で、滑らかな局所切断をもつ（Corollary 3.2-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
