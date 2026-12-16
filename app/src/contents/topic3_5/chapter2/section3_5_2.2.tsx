import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function MatrixExponentialViaJordanNormalForm() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">
                定義の級数を直接足し合わせて <InlineMath math="e^{At}" /> を求めるのは、対角行列やべき零行列以外では困難です。線形代数学で学んだジョルダン標準形を使うと、任意の行列を「対角部分 + べき零部分」に分解でき、<InlineMath math="e^{At}" /> を有限の計算で求められます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">計算の方針は、行列をできるだけ単純な形に変えてから指数をとることです。相似な行列の指数は、同じ変換行列で結ばれるので、標準形の指数がわかれば元の行列の指数もわかります。まず、標準形を構成する部品を調べます。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">ジョルダン細胞の指数関数</h2>

            <p className="leading-relaxed">
                固有値 <InlineMath math="\lambda" /> の <InlineMath math="k" /> 次のジョルダン細胞は <InlineMath math="J = \lambda I + N" /> と書けます。ここで <InlineMath math="N" /> は対角線のすぐ上に 1 が並び、他は 0 の行列で、<InlineMath math="N^k = O" /> を満たします。
            </p>

            <ContentBox type="theorem" title="Theorem 2.2-1 (ジョルダン細胞の指数関数)">
                <p><InlineMath math="k" /> 次のジョルダン細胞 <InlineMath math="J = \lambda I + N" /> に対して</p>
                <BlockMath math="e^{Jt} = e^{\lambda t}\sum_{m=0}^{k-1}\frac{t^m}{m!}N^m" />
                <p>が成り立つ。すなわち <InlineMath math="e^{Jt}" /> の <InlineMath math="(i, i + m)" /> 成分は <InlineMath math="e^{\lambda t}t^m/m!" /> で、対角線より下の成分は 0 である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\lambda I" /> は任意の行列と可換なので、Proposition 2.1-1 (2) から <InlineMath math="e^{Jt} = e^{\lambda It}e^{Nt} = e^{\lambda t}e^{Nt}" /> である。<InlineMath math="N^m = O" />（<InlineMath math="m \ge k" />）なので <InlineMath math="e^{Nt}" /> の級数は <InlineMath math="m \le k - 1" /> の有限和になる。<InlineMath math="N^m" /> は <InlineMath math="(i, i + m)" /> 成分だけが 1 の行列なので、成分の記述も従う。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                小さいサイズの細胞で、公式を具体的に書き下します。
            </p>

            <ContentBox type="example" title="Example 2.2-1 (2 次と 3 次のジョルダン細胞)">
                <p>Theorem 2.2-1 から</p>
                <BlockMath math="\exp\begin{pmatrix}\lambda&1\\0&\lambda\end{pmatrix}t = e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix}" />
                <BlockMath math="\exp\begin{pmatrix}\lambda&1&0\\0&\lambda&1\\0&0&\lambda\end{pmatrix}t = e^{\lambda t}\begin{pmatrix}1&t&t^2/2\\0&1&t\\0&0&1\end{pmatrix}" />
                <p>である。2 次の場合に微分すると</p>
                <BlockMath math="\frac{d}{dt}e^{\lambda t}\begin{pmatrix}1&t\\0&1\end{pmatrix} = e^{\lambda t}\begin{pmatrix}\lambda&\lambda t + 1\\0&\lambda\end{pmatrix}" />
                <p>であり、これは <InlineMath math="Je^{Jt}" /> に等しい（Theorem 2.1-1）。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">ジョルダン細胞では、指数関数が指数因子と多項式の積に分かれました。一般の行列はこの部品を並べたものと相似なので、部品ごとの結果を組み合わせれば全体が求まります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">一般行列への拡張と計算手順</h2>

            <p className="leading-relaxed">
                任意の複素正方行列 <InlineMath math="A" /> は、正則行列 <InlineMath math="P" /> によって <InlineMath math="A = PJP^{-1}" /> とジョルダン標準形 <InlineMath math="J" />（ジョルダン細胞をブロック対角に並べた行列）に変換できます。
            </p>

            <ContentBox type="proposition" title="Proposition 2.2-1 (ジョルダン分解による計算)">
                <p><InlineMath math="A = PJP^{-1}" />、<InlineMath math="J = \mathrm{diag}(J_1, \ldots, J_r)" />（<InlineMath math="J_i" /> はジョルダン細胞）とすると</p>
                <BlockMath math="e^{At} = P\,\mathrm{diag}(e^{J_1t}, \ldots, e^{J_rt})\,P^{-1}" />
                <p>である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>Proposition 2.1-1 (5) から <InlineMath math="e^{At} = Pe^{Jt}P^{-1}" /> である。ブロック対角行列のべきは各ブロックのべきを並べたもの <InlineMath math="J^m = \mathrm{diag}(J_1^m, \ldots, J_r^m)" /> なので、級数を項ごとに比べて <InlineMath math="e^{Jt} = \mathrm{diag}(e^{J_1t}, \ldots, e^{J_rt})" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400"><InlineMath math="\square" /></div>
            </ContentBox>

            <p className="leading-relaxed">
                固有値が重複して対角化できない場合は、<InlineMath math="P" /> を求めなくても、<InlineMath math="A - \lambda I" /> がべき零であることを直接使えます。
            </p>

            <ContentBox type="example" title="Example 2.2-2 (重根の場合)">
                <p><InlineMath math="A = \begin{pmatrix}1&1\\-1&3\end{pmatrix}" /> の固有多項式は <InlineMath math="\lambda^2 - 4\lambda + 4 = (\lambda - 2)^2" /> である。<InlineMath math="N = A - 2I = \begin{pmatrix}-1&1\\-1&1\end{pmatrix}" /> は <InlineMath math="N^2 = O" /> を満たす（ケーリー＝ハミルトンの定理）。<InlineMath math="2I" /> と <InlineMath math="N" /> は可換なので</p>
                <BlockMath math="e^{At} = e^{2t}(I + tN) = e^{2t}\begin{pmatrix}1 - t&t\\-t&1 + t\end{pmatrix}" />
                <p>である。<InlineMath math="N \neq O" /> なので <InlineMath math="A" /> は対角化できず、解に <InlineMath math="te^{2t}" /> が現れる。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 2.2-3 (対角化可能な場合)">
                <p><InlineMath math="A = \begin{pmatrix}4&1\\-2&1\end{pmatrix}" /> の固有多項式は <InlineMath math="\lambda^2 - 5\lambda + 6" /> で、固有値は <InlineMath math="2, 3" /> である。固有ベクトルは <InlineMath math="(1, -2)^T" />、<InlineMath math="(1, -1)^T" /> なので</p>
                <BlockMath math="P = \begin{pmatrix}1&1\\-2&-1\end{pmatrix}, \qquad P^{-1} = \begin{pmatrix}-1&-1\\2&1\end{pmatrix}" />
                <p>である。<InlineMath math="e^{At} = P\,\mathrm{diag}(e^{2t}, e^{3t})P^{-1}" /> を計算すると</p>
                <BlockMath math="e^{At} = \begin{pmatrix}-e^{2t} + 2e^{3t}&-e^{2t} + e^{3t}\\2e^{2t} - 2e^{3t}&2e^{2t} - e^{3t}\end{pmatrix}" />
                <p>を得る。<InlineMath math="t = 0" /> では <InlineMath math="I" /> であり、<InlineMath math="t = 0" /> での微分係数は</p>
                <BlockMath math="\begin{pmatrix}-2 + 6&-2 + 3\\4 - 6&4 - 3\end{pmatrix} = \begin{pmatrix}4&1\\-2&1\end{pmatrix} = A" />
                <p>となり、Theorem 2.1-1 と整合する。</p>
            </ContentBox>

            <p className="leading-relaxed">この表示から、長い時間が経ったときの解の大きさは、固有値の実部でほぼ決まることが読み取れます。重複した固有値があるときには、多項式の因子が加わります。次節では、解全体の構造を整理します。</p>
            <p className="leading-relaxed">具体的な計算では、固有値を求め、重複の有無を確かめてから方法を選びます。</p>

            <p className="leading-relaxed">
                以上から、<InlineMath math="e^{At}" /> の成分は常に <InlineMath math="t^me^{\lambda t}" /> の線形結合であることがわかります。
            </p>

            <ContentBox type="remark" title="重複固有値と多項式の増大">
                <p><InlineMath math="e^{At}" /> の成分は、固有値 <InlineMath math="\lambda" /> と、それに対応するジョルダン細胞の次数 <InlineMath math="k" /> について <InlineMath math="t^me^{\lambda t}" />（<InlineMath math="m < k" />）の線形結合です。重複固有値があってもジョルダン細胞が 1 次なら多項式因子は現れず、細胞が大きいときだけ <InlineMath math="t^m" /> が現れます。複素固有値 <InlineMath math="\alpha \pm i\beta" /> からは <InlineMath math="e^{\alpha t}\cos\beta t" />、<InlineMath math="e^{\alpha t}\sin\beta t" /> が生じます。また <InlineMath math="e^{At}" /> のラプラス変換は <InlineMath math="(sI - A)^{-1}" /> なので、レゾルベントを部分分数分解して逆変換しても <InlineMath math="e^{At}" /> が求められます（フーリエ解析）。</p>
            </ContentBox>


            <p className="leading-relaxed">
                ここまでで、この節では「ジョルダン標準形による<InlineMath math="e^{At}" />の計算」について見てきました。最後に、要点をまとめておきます。次の §2.3 では「基本行列と一般解」を扱います。
            </p>

            <ContentBox type="note" title="§2.2 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>ジョルダン細胞 <InlineMath math="\lambda I + N" /> の指数関数は <InlineMath math="\displaystyle e^{\lambda t}\sum_{m<k}t^mN^m/m!" /> で、有限和になる。</li>
                    <li><InlineMath math="A = PJP^{-1}" /> なら <InlineMath math="e^{At} = Pe^{Jt}P^{-1}" /> であり、<InlineMath math="e^{Jt}" /> は細胞ごとに計算できる。</li>
                    <li>2 次の重根では <InlineMath math="(A - \lambda I)^2 = O" /> を使い、<InlineMath math="e^{At} = e^{\lambda t}(I + t(A - \lambda I))" /> と計算できる。</li>
                    <li><InlineMath math="e^{At}" /> の成分は <InlineMath math="t^me^{\lambda t}" /> の線形結合である。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
