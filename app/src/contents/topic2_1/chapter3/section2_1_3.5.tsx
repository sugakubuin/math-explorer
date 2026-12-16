import { BlockMath, InlineMath } from 'react-katex';
import ContentBox from '../../../components/content/ContentBox';
import 'katex/dist/katex.min.css';

export default function ChangeOfBasisAndRepresentation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                前節で、ベクトル空間に「基底」を一つ固定すれば、線形写像は「表現行列を掛ける」という操作に翻訳できることを見ました。
                では、その<strong>「基底」の選び方を変えたい</strong>ときはどうなるでしょうか。<br />
                視点（基底）を変えると、同じ線形写像であっても表現に使用される行列の成分はガラリと変わります。ここではその変換ルールについて考えます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">基底変換と表現行列の変換則</h2>

            <p>
                最も重要でよく現れるのは、同じ空間 <InlineMath math="V" /> からそれ自身への線形写像（線形変換といいます）の基底を取り替えるケースです。
            </p>


            <ContentBox type="definition" title="Definition 3.5-1 （相似（Similar））">
                <p>正方行列 <InlineMath math="A,B" /> に対し、正則行列 <InlineMath math="P" /> が存在して <InlineMath math="B=P^{-1}AP" /> と書けるとき、<InlineMath math="A" /> と <InlineMath math="B" /> は相似であるという。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 3.5-1 （相似な行列の例）">
                <p><InlineMath math="A=\begin{pmatrix}1&0\\0&2\end{pmatrix}" />、<InlineMath math="P=\begin{pmatrix}1&1\\0&1\end{pmatrix}" /> とすると <InlineMath math="P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}" /> であり、<InlineMath math="AP=\begin{pmatrix}1&1\\0&2\end{pmatrix}" />、<InlineMath math="P^{-1}AP=\begin{pmatrix}1&-1\\0&2\end{pmatrix}" /> となる。したがって <InlineMath math="A" /> と <InlineMath math="B=\begin{pmatrix}1&-1\\0&2\end{pmatrix}" /> は相似である。トレース <InlineMath math="3" /> と行列式 <InlineMath math="2" /> はともに一致している。</p>
            </ContentBox>

            <p className="leading-relaxed">
                相似という関係は、単なる行列の関係式ではなく、同じ線形写像を異なる基底で表したものであることを意味します。この対応を定理として述べます。
            </p>

            <ContentBox type="theorem" title="Theorem 3.5-1 （基底変換に伴う表現行列の変換公式）">
                <p>
                    <InlineMath math="V" /> をベクトル空間とし、<InlineMath math="f: V \to V" /> を線形写像とする。
                    <InlineMath math="V" /> の古い基底を <InlineMath math="E = \{\boldsymbol{e}_1, \dots, \boldsymbol{e}_n\}" />、新しい基底を <InlineMath math="E' = \{\boldsymbol{e}'_1, \dots, \boldsymbol{e}'_n\}" /> とする。
                </p>
                <p>
                    このとき、古い基底から新しい基底への<strong>基底変換行列</strong>を <InlineMath math="P" /> とする（すなわち、新基底のベクトルを旧基底の線形結合で表したときの係数行列）。<br />
                    基底 <InlineMath math="E" /> に関する <InlineMath math="f" /> の表現行列を <InlineMath math="A" />、基底 <InlineMath math="E'" /> に関する表現行列を <InlineMath math="A'" /> とすると、以下の関係が成り立つ。
                </p>
                <BlockMath math="A' = P^{-1} A P" />
            </ContentBox>

            <p className="leading-relaxed">
                基底の取り替えによる座標の変換則（Theorem 2.5-1）を、写像の前後で2回用いて示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>
                    任意のベクトル <InlineMath math="\boldsymbol{x} \in V" /> を考える。
                    古い基底 <InlineMath math="E" /> に関する座標ベクトルを <InlineMath math="\boldsymbol{x}_E" />、新しい基底 <InlineMath math="E'" /> に関する座標ベクトルを <InlineMath math="\boldsymbol{x}_{E'}" /> とすると、これらは基底変換行列 <InlineMath math="P" /> を用いて次のように関係している。
                </p>
                <BlockMath math="\boldsymbol{x}_E = P \boldsymbol{x}_{E'} \quad \dots \text{(1)}" />
                <p>
                    同様に、写像先のベクトル <InlineMath math="f(\boldsymbol{x})" /> の2つの基底による座標ベクトルについても、
                </p>
                <BlockMath math="f(\boldsymbol{x})_E = P f(\boldsymbol{x})_{E'} \quad \dots \text{(2)}" />
                <p>
                    が成り立つ。
                </p>
                <p>
                    一方で、表現行列の定義から、それぞれの基底における座標ベクトルたちは表現行列を介して次のように移り変わるはずである。
                </p>
                <BlockMath math="f(\boldsymbol{x})_E = A \boldsymbol{x}_E \quad \text{および} \quad f(\boldsymbol{x})_{E'} = A' \boldsymbol{x}_{E'}" />
                <p>
                    (2)式の右側の <InlineMath math="f(\boldsymbol{x})_{E'}" /> に <InlineMath math="A' \boldsymbol{x}_{E'}" /> を代入し、左側に <InlineMath math="A \boldsymbol{x}_E" /> を代入すると、
                </p>
                <BlockMath math="A \boldsymbol{x}_E = P (A' \boldsymbol{x}_{E'})" />
                <p>
                    ここで(1)式 <InlineMath math="\boldsymbol{x}_E = P \boldsymbol{x}_{E'}" /> を左辺に代入すると、
                </p>
                <BlockMath math="A (P \boldsymbol{x}_{E'}) = P A' \boldsymbol{x}_{E'}" />
                <p>
                    これがどんな座標ベクトル <InlineMath math="\boldsymbol{x}_{E'}" /> に対しても成り立つためには、行列として一致していなければならない。
                </p>
                <BlockMath math="A P = P A'" />
                <p>
                    基底変換行列 <InlineMath math="P" /> は基底同士の変換であるため必ず正則行列（逆行列を持つ）である。よって両辺の左から <InlineMath math="P^{-1}" /> を掛けると、
                </p>
                <BlockMath math="A' = P^{-1} A P" />
                <p>
                    が得られる。
                </p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                基底を取り替えると、行列が簡単な形になることがあります。具体例で見てみましょう。
            </p>


            <ContentBox type="example" title="Example 3.5-2 （基底変換による対角化）">
                <p><InlineMath math="A=\begin{pmatrix}2&1\\0&3\end{pmatrix}" /> の定める線形変換を、基底 <InlineMath math="(1,0),(1,1)" /> で表す。基底変換行列は <InlineMath math="P=\begin{pmatrix}1&1\\0&1\end{pmatrix}" />、<InlineMath math="P^{-1}=\begin{pmatrix}1&-1\\0&1\end{pmatrix}" /> である。<InlineMath math="AP=\begin{pmatrix}2&3\\0&3\end{pmatrix}" /> であるから、<InlineMath math="P^{-1}AP=\begin{pmatrix}1&-1\\0&1\end{pmatrix}\begin{pmatrix}2&3\\0&3\end{pmatrix}=\begin{pmatrix}2&0\\0&3\end{pmatrix}" /> と対角行列になる。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">相似変換の意味と不変量</h2>

            <p>
                行列 <InlineMath math="A" /> に対して正則行列 <InlineMath math="P" /> を用いて <InlineMath math="P^{-1} A P" /> を作る操作を<strong>相似変換（Similarity Transformation）</strong>と呼び、<InlineMath math="A" /> と <InlineMath math="A'" /> は<strong>相似である（Similar）</strong>と言います。
            </p>

            <ContentBox type="remark" title="相似変換の意味する「視点の変更」">
                <p>
                    <InlineMath math="P^{-1} A P" /> という積の順番を解読すると、その意味が鮮明に浮かび上がります。<br />
                    行列を右から（先に）掛ける順に読んでいきましょう。
                </p>
                <ul className="list-disc pl-5 mt-2 space-y-2">
                    <li>
                        <strong>ステップ1：<InlineMath math="P" /> を掛ける</strong><br />
                        新しい基底（<InlineMath math="E'" />）での座標を一旦古い基底（<InlineMath math="E" />）での座標に<strong>「翻訳」</strong>します。
                    </li>
                    <li>
                        <strong>ステップ2：<InlineMath math="A" /> を掛ける</strong><br />
                        古い基底の世界の中で、線形写像 <InlineMath math="f" /> による変換を<strong>「実行」</strong>します。
                    </li>
                    <li>
                        <strong>ステップ3：<InlineMath math="P^{-1}" /> を掛ける</strong><br />
                        変換後の結果を、再び新しい基底（<InlineMath math="E'" />）での座標に<strong>「翻訳し直す」</strong>。
                    </li>
                </ul>
                <p className="mt-4">
                    つまり、相似関係にある2つの行列 <InlineMath math="A" /> と <InlineMath math="P^{-1}AP" /> は、「本質的には全く同じ空間の歪め方（線形写像）」を行っているにすぎません。
                    <strong>単に見ている「座標軸（基底）」が違うだけ</strong>なのです。<br />
                    この事実は、後に学ぶ「行列の対角化（行列を最もシンプルに見える基底へ取り替えること）」の最大の動機となります。
                </p>
            </ContentBox>

            <p className="leading-relaxed">
                視点を変えても変わらない量があります。それが相似不変量です。
            </p>


            <ContentBox type="proposition" title="Proposition 3.5-1 （相似な行列の不変量）">
                <p>相似な行列 <InlineMath math="A" /> と <InlineMath math="B=P^{-1}AP" /> は、行列式、トレース、階数が等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                行列式・トレース・階数が不変であることを、1つずつ確かめます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p>行列式の積性から <InlineMath math="\det(P^{-1}AP)=\det(P^{-1})\det A\det P=\det A" /> である。トレースについては、まず <InlineMath math="n" /> 次正方行列 <InlineMath math="X=(x_{ij})" />、<InlineMath math="Y=(y_{ij})" /> に対して巡回性 <InlineMath math="\mathrm{tr}(XY)=\mathrm{tr}(YX)" /> を示す。和の順序を入れ替えると</p>
                <BlockMath math="\begin{aligned} \mathrm{tr}(XY) &= \sum_{i=1}^n \sum_{j=1}^n x_{ij} y_{ji} \\ &= \sum_{j=1}^n \sum_{i=1}^n y_{ji} x_{ij} = \mathrm{tr}(YX) \end{aligned}" />
                <p>である。これを <InlineMath math="X=P^{-1}" />、<InlineMath math="Y=AP" /> に使うと <InlineMath math="\mathrm{tr}(P^{-1}AP)=\mathrm{tr}(APP^{-1})=\mathrm{tr}\,A" /> である。階数については、<InlineMath math="P" /> が正則であるから <InlineMath math="AP" /> の像は <InlineMath math="A" /> の像に等しく、さらに <InlineMath math="P^{-1}" /> は単射であるから像の次元を変えない。よって <InlineMath math="\mathrm{rank}(P^{-1}AP)=\mathrm{rank}\,A" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                不変量の値が一致することを、Example 3.5-2 の行列で確認しましょう。
            </p>


            <ContentBox type="example" title="Example 3.5-3 （不変量の確認）">
                <p>Example 3.5-2 の <InlineMath math="A=\begin{pmatrix}2&1\\0&3\end{pmatrix}" /> と <InlineMath math="P^{-1}AP=\mathrm{diag}(2,3)" /> について、<InlineMath math="\det A=6=2\cdot 3" />、<InlineMath math="\mathrm{tr}\,A=5=2+3" /> であり、行列式とトレースが一致する。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「基底変換と表現行列の変換」について見てきました。最後に、要点をまとめておきます。次の §3.6 では「商ベクトル空間」を扱います。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§3.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>線形写像の表現行列は基底の取り方によって姿を変える（Theorem 3.5-1）。</li>
                    <li>新しい基底での表現行列は、元の表現行列を基底変換行列で挟んだ <InlineMath math="P^{-1} A P" /> で与えられる（相似変換）。</li>
                    <li>相似な行列同士は、本質的に「同じ線形写像」を表しており、単に「見る角度（基底）」が違うだけである（Remark）。</li>
                    <li>相似な行列は行列式・トレース・階数を共有する（Proposition 3.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
