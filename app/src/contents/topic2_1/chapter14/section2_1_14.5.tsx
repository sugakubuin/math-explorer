import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function PolarDecomposition() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                複素数 <InlineMath math="z" /> が絶対値 <InlineMath math="r \geq 0" /> と偏角 <InlineMath math="\theta" /> を用いて極形式 <InlineMath math="z = r e^{i\theta}" /> で表されるように、
                正方行列に対しても、「半正定値行列（<InlineMath math="r" /> に対応するスケールや伸び）」と「直交行列（<InlineMath math="e^{i\theta}" /> に対応する回転）」の積に分解することができます。
                これを<strong>極分解</strong> (<InlineMath math="\text{polar decomposition}" />) と呼び、特異値分解から自然に導出されます。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">極分解定理</h2>

            <ContentBox type="theorem" title="Theorem 14.5-1 （極分解定理 / Polar Decomposition）">
                <p>任意の <InlineMath math="n\times n" /> 実行列 <InlineMath math="A" /> は、直交行列 <InlineMath math="Q" /> と半正定値対称行列 <InlineMath math="S=\sqrt{A^TA}" /> により <InlineMath math="A=QS" /> と書ける（右極分解）。</p>
            </ContentBox>

            <p className="leading-relaxed">
                極分解は、特異値分解 <InlineMath math="U\Sigma V^T" /> を <InlineMath math="UV^T" /> と <InlineMath math="V\Sigma V^T" /> の積に組み替えることで得られます。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> の特異値分解を <InlineMath math="A=U\Sigma V^T" /> とする（<InlineMath math="A" /> は正方行列であるから <InlineMath math="U,\Sigma,V" /> はすべて <InlineMath math="n\times n" />）。<InlineMath math="V^TV=I" /> を挿入して <InlineMath math="A=(UV^T)(V\Sigma V^T)" /> と書き、<InlineMath math="Q=UV^T" />、<InlineMath math="S=V\Sigma V^T" /> とおく。</p>
                <p className="mt-2"><InlineMath math="Q^TQ=VU^TUV^T=VV^T=I" /> であるから <InlineMath math="Q" /> は直交行列である。<InlineMath math="S^T=V\Sigma^TV^T=V\Sigma V^T=S" /> より <InlineMath math="S" /> は対称であり、<InlineMath math="\displaystyle \boldsymbol{x}^TS\boldsymbol{x}=(V^T\boldsymbol{x})^T\Sigma(V^T\boldsymbol{x})=\sum_i\sigma_iy_i^2\geq 0" />（<InlineMath math="\boldsymbol{y}=V^T\boldsymbol{x}" />）より半正定値である。さらに <InlineMath math="S^2=V\Sigma^2V^T=A^TA" /> であるから、半正定値平方根の一意性（Theorem 13.4-1）により <InlineMath math="S=\sqrt{A^TA}" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                2次の正方行列で、極分解を求めてみましょう。
            </p>


            <ContentBox type="example" title="Example 14.5-1 （2次正方行列の極分解）">
                <p><InlineMath math="A=\begin{pmatrix}3&0\\4&5\end{pmatrix}" /> の <InlineMath math="A^TA=\begin{pmatrix}25&20\\20&25\end{pmatrix}" /> の固有値 <InlineMath math="45,\ 5" /> と射影 <InlineMath math="P_1=\frac{1}{2}\begin{pmatrix}1&1\\1&1\end{pmatrix}" />、<InlineMath math="P_2=\frac{1}{2}\begin{pmatrix}1&-1\\-1&1\end{pmatrix}" /> により、<InlineMath math="S=\sqrt{A^TA}=3\sqrt{5}P_1+\sqrt{5}P_2=\sqrt{5}\begin{pmatrix}2&1\\1&2\end{pmatrix}" /> である（<InlineMath math="S^2=5\begin{pmatrix}5&4\\4&5\end{pmatrix}=A^TA" /> を確認できる）。<InlineMath math="S^{-1}=\dfrac{1}{3\sqrt{5}}\begin{pmatrix}2&-1\\-1&2\end{pmatrix}" /> より</p>
                <BlockMath math="Q=AS^{-1}=\frac{1}{3\sqrt{5}}\begin{pmatrix}6&-3\\3&6\end{pmatrix}=\frac{1}{\sqrt{5}}\begin{pmatrix}2&-1\\1&2\end{pmatrix}" />
                <p className="mt-2">となる。列ベクトル <InlineMath math="(2,1)^T/\sqrt{5}" />、<InlineMath math="(-1,2)^T/\sqrt{5}" /> は正規直交であるから、<InlineMath math="Q" /> は直交行列である。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 14.5-2 （回転と拡大）">
                <p><InlineMath math="A=\begin{pmatrix}0&-3\\3&0\end{pmatrix}" /> では <InlineMath math="A^TA=9I" /> であるから <InlineMath math="S=3I" /> であり、<InlineMath math="Q=AS^{-1}=\dfrac{1}{3}A=\begin{pmatrix}0&-1\\1&0\end{pmatrix}" /> は <InlineMath math="90^\circ" /> 回転である。すなわち <InlineMath math="A" /> は「<InlineMath math="90^\circ" /> 回転と <InlineMath math="3" /> 倍の拡大」の合成である。</p>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />
            <h2 className="text-2xl font-bold mt-8 mb-6">一意性と意味</h2>

            <ContentBox type="proposition" title="Proposition 14.5-1 （正則行列の極分解の一意性）">
                <p><InlineMath math="A" /> が正則ならば、<InlineMath math="S" /> は正定値であり、極分解 <InlineMath math="A=QS" /> は一意である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                正定値性と一意性を、<InlineMath math="A^TA" /> の平方根の一意性から示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\boldsymbol{x}\neq\boldsymbol{0}" /> に対して <InlineMath math="\boldsymbol{x}^TA^TA\boldsymbol{x}=\|A\boldsymbol{x}\|^2>0" /> であるから <InlineMath math="A^TA" /> は正定値であり、Theorem 13.4-1 により <InlineMath math="S=\sqrt{A^TA}" /> も正定値（特に正則）である。</p>
                <p className="mt-2">一意性を示す。<InlineMath math="A=Q_1S_1=Q_2S_2" />（<InlineMath math="Q_i" /> は直交行列、<InlineMath math="S_i" /> は半正定値対称行列）とすると、<InlineMath math="A^TA=S_1^TQ_1^TQ_1S_1=S_1^2" /> であり、同様に <InlineMath math="A^TA=S_2^2" /> である。Theorem 13.4-1 の半正定値平方根の一意性により <InlineMath math="S_1=S_2=S" /> を得る。<InlineMath math="S" /> は正則であるから <InlineMath math="Q_1=AS^{-1}=Q_2" /> である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                正則でない場合に一意性が失われる例を、見てみましょう。
            </p>


            <ContentBox type="example" title="Example 14.5-3 （正則でない場合の非一意性）">
                <p><InlineMath math="A=\begin{pmatrix}0&0\\1&0\end{pmatrix}" /> では <InlineMath math="A^TA=\begin{pmatrix}1&0\\0&0\end{pmatrix}" /> より <InlineMath math="S=\begin{pmatrix}1&0\\0&0\end{pmatrix}" /> である。<InlineMath math="QS" /> は <InlineMath math="Q" /> の第1列と零ベクトルを並べた行列であり、これが <InlineMath math="A" /> に等しいためには <InlineMath math="Q" /> の第1列が <InlineMath math="(0,1)^T" /> であればよい。第2列は第1列に直交する単位ベクトルであればよく、<InlineMath math="\pm(1,0)^T" /> のどちらでもよいので、<InlineMath math="Q=\begin{pmatrix}0&\pm 1\\1&0\end{pmatrix}" /> の2通りがあり、<InlineMath math="Q" /> は一意でない。</p>
            </ContentBox>

            <p>
                証明のとおり、極分解は特異値分解の「別の読み方」です。
                SVDが「回転→伸縮→回転」と3ステップに分けるのに対し、極分解は「伸縮→回転」の2ステップに束ね直しています。
                この視点は、物理学や工学の応用で非常に重要になります。
            </p>

            <ContentBox type="remark" title="極分解の意味">
                <p className="leading-relaxed">
                    連続体力学や画像処理などにおいて、行列 <InlineMath math="A" /> を「物体の変形」とみなすことがあります。
                    極分解 <InlineMath math="A = QS" /> は、任意の線形な変形を次のように解釈できることを意味します。
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-2">
                    <li><strong><InlineMath math="S" /> の作用（ストレッチ、純粋変形）：</strong> それぞれの主軸方向（<InlineMath math="V" /> の列ベクトルの方向）へ <InlineMath math="\sigma_i" /> 倍の引き伸ばしや圧縮を行う。</li>
                    <li><strong><InlineMath math="Q" /> の作用（剛体回転）：</strong> その後（または前）、形状を変えずに全体を回転（および鏡映）させる。</li>
                </ul>
                <p className="leading-relaxed mt-2">
                    これは元の特異値分解 <InlineMath math="U \Sigma V^T" /> の <InlineMath math="3" /> つのステップを <InlineMath math="2" /> つに束ね直したものと見ることができ、
                    「回転」と「変形」への分離が非常に明確になるというメリットがあります。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                この節では「極分解」を学びました。大切な点を次に整理します。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§14.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>任意の正方行列は、直交行列 <InlineMath math="Q" /> と半正定値対称行列 <InlineMath math="S" /> の積 <InlineMath math="A = QS" /> に分解できる（<strong>極分解</strong>）。</li>
                    <li><InlineMath math="A" /> が正則であれば、<InlineMath math="S" /> は正定値となり、この分解は一意である。</li>
                    <li>極分解は「ストレッチ（変形）+ 回転」への分離であり、複素数の極形式の行列版と見なせる。</li>
                    <li>正則行列の極分解 <InlineMath math="A=QS" /> は一意であり、<InlineMath math="S" /> は正定値である（Proposition 14.5-1）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
