import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function LowRankApproximation() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p>
                特異値分解の最も重要な応用の1つが<strong>低ランク近似</strong> (<InlineMath math="\text{low-rank approximation}" />) です。これは、与えられた行列をそれより低いランク（階数）を持つ行列で近似する問題であり、画像圧縮やノイズ除去、主成分分析（PCA）など、多くのデータ処理に応用されています。
                この近似において、SVDが最良の解を与えることを保証するのがエッカート＝ヤング (<InlineMath math="\text{Eckart-Young}" />) の定理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">フロベニウスノルム</h2>

            <p className="leading-relaxed">
                低ランク近似の誤差を測るために、まず行列間の「距離」を定義する必要があります。
                ここでは最も標準的な指標である<strong>フロベニウスノルム</strong>を用います。
            </p>

            <ContentBox type="definition" title="Definition 14.3-1 （フロベニウスノルム）">
                <p className="leading-relaxed">
                    <InlineMath math="m \times n" /> の実行列 <InlineMath math="A = (a_{ij})" /> に対して、その成分の二乗和の平方根を<b>フロベニウスノルム</b> (<InlineMath math="\text{Frobenius norm}" />) と呼び、<InlineMath math="\|A\|_F" /> と表す。
                </p>
                <BlockMath math="\|A\|_F = \sqrt{\sum_{i=1}^m \sum_{j=1}^n a_{ij}^2}" />
                <p className="leading-relaxed">
                    また、フロベニウスノルムはトレース (<InlineMath math="\mathrm{Tr}" />) を用いて次のように表すこともできる。
                </p>
                <BlockMath math="\|A\|_F = \sqrt{\mathrm{Tr}(A^T A)} = \sqrt{\mathrm{Tr}(A A^T)}" />
            </ContentBox>

            <ContentBox type="example" title="Example 14.3-1 （フロベニウスノルムの計算）">
                <p><InlineMath math="A=\begin{pmatrix}1&2\\2&0\end{pmatrix}" /> について <InlineMath math="\|A\|_F^2=1+4+4+0=9" /> であるから、<InlineMath math="\|A\|_F=3" /> である。</p>
            </ContentBox>

            <p className="leading-relaxed">
                フロベニウスノルムは、特異値の二乗和としても表せます。
            </p>


            <ContentBox type="proposition" title="Proposition 14.3-1 （フロベニウスノルムと特異値）">
                <p><InlineMath math="\displaystyle \|A\|_F^2=\sum_i\sigma_i^2" />、すなわち <InlineMath math="\|A\|_F" /> は特異値の二乗和の平方根に等しい。</p>
            </ContentBox>

            <p className="leading-relaxed">
                <InlineMath math="A^TA" /> のトレースとして書き直して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="\displaystyle \|A\|_F^2=\sum_{i,j}a_{ij}^2" /> は <InlineMath math="A^TA" /> の対角成分の和、すなわち <InlineMath math="\mathrm{tr}(A^TA)" /> に等しい。特異値分解 <InlineMath math="A=U\Sigma V^T" /> より <InlineMath math="A^TA=V\Sigma^T\Sigma V^T" /> であるから、トレースの巡回性 <InlineMath math="\mathrm{tr}(XY)=\mathrm{tr}(YX)" /> により</p>
                <BlockMath math="\begin{aligned} \mathrm{tr}(A^TA) &= \mathrm{tr}(V\Sigma^T\Sigma V^T) \\ &= \mathrm{tr}(\Sigma^T\Sigma V^TV) = \mathrm{tr}(\Sigma^T\Sigma) = \sum_i\sigma_i^2 \end{aligned}" />
                <p className="mt-2">である。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                二乗和の関係を、具体的な行列で確かめましょう。
            </p>


            <ContentBox type="example" title="Example 14.3-2 （二乗和の確認）">
                <p>Example 14.2-2 の <InlineMath math="A=\begin{pmatrix}3&0\\4&5\end{pmatrix}" /> では、<InlineMath math="\|A\|_F^2=9+0+16+25=50" /> であり、特異値 <InlineMath math="3\sqrt{5},\ \sqrt{5}" /> について <InlineMath math="(3\sqrt{5})^2+(\sqrt{5})^2=45+5=50" /> と一致する。</p>
            </ContentBox>

            <p>
                この距離の定義を用いて、行列の最適な近似について述べるのがエッカート＝ヤングの定理です。
            </p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <h2 className="text-2xl font-bold mt-8 mb-6">エッカート＝ヤングの定理</h2>

            <ContentBox type="theorem" title="Theorem 14.3-1 （エッカート＝ヤングの定理 / Eckart-Young Theorem）">
                <p className="leading-relaxed">
                    ランク <InlineMath math="r" /> の行列 <InlineMath math="A \in \mathbb{R}^{m \times n}" /> の特異値分解を次のように表す。
                </p>
                <BlockMath math="A = U \Sigma V^T = \sum_{i=1}^r \sigma_i \bm{u}_i \bm{v}_i^T" />
                <p className="leading-relaxed">
                    ここで <InlineMath math="\sigma_1 \geq \sigma_2 \geq \dots \geq \sigma_r > 0" /> は特異値、<InlineMath math="\bm{u}_i, \bm{v}_i" /> はそれぞれ左、右特異ベクトルである。
                </p>
                <p className="leading-relaxed mt-2">
                    ある整数 <InlineMath math="k" /> (<InlineMath math="1 \leq k < r" />) を与えたとき、ランクが <InlineMath math="k" /> 以下の任意の行列 <InlineMath math="B" /> の中で、フロベニウスノルムに関する距離 <InlineMath math="\|A - B\|_F" /> を最小にする行列 <InlineMath math="A_k" /> は、次のように特異値分解を第 <InlineMath math="k" /> 項までで打ち切ったものである。
                </p>
                <BlockMath math="A_k = \sum_{i=1}^k \sigma_i \bm{u}_i \bm{v}_i^T" />
                <p className="leading-relaxed">
                    そして、そのときの最小二乗誤差は次のように与えられる。
                </p>
                <BlockMath math="\min_{\mathrm{rank}(B) \leq k} \|A - B\|_F^2 = \|A - A_k\|_F^2 = \sum_{i=k+1}^r \sigma_i^2" />
            </ContentBox>

            <p className="leading-relaxed">
                エッカート＝ヤングの定理は、特異値分解の上位 <InlineMath math="k" /> 項だけを残したものが最良の近似であることを述べています。特異値の大小に基づいて、誤差を評価して示します。
            </p>


            <ContentBox type="proof" title="Proof">
                <p><InlineMath math="A" /> の <InlineMath math="n" /> 個の特異値を <InlineMath math="\sigma_1\geq\dots\geq\sigma_n\geq 0" />（<InlineMath math="j>r" /> では <InlineMath math="\sigma_j=0" />）とし、<InlineMath math="\boldsymbol{v}_1,\dots,\boldsymbol{v}_n" /> を対応する右特異ベクトルとする。</p>
                <p className="mt-2">まず <InlineMath math="A_k" /> の誤差を求める。<InlineMath math="\displaystyle A-A_k=\sum_{i=k+1}^r\sigma_i\boldsymbol{u}_i\boldsymbol{v}_i^T=U\Sigma'V^T" />（<InlineMath math="\Sigma'" /> は対角成分が <InlineMath math="0,\dots,0,\sigma_{k+1},\dots,\sigma_r,0,\dots,0" /> の行列）である。直交行列を掛けてもフロベニウスノルムは変わらない（<InlineMath math="\|UMV^T\|_F^2=\mathrm{tr}(VM^TU^TUMV^T)=\mathrm{tr}(M^TM)=\|M\|_F^2" />）ので、<InlineMath math="\displaystyle \|A-A_k\|_F^2=\sum_{i=k+1}^r\sigma_i^2" /> である。</p>
                <p className="mt-2">次に、<InlineMath math="\mathrm{rank}\,B\leq k" /> なる任意の <InlineMath math="B" /> に対して <InlineMath math="\displaystyle \|A-B\|_F^2\geq\sum_{i>k}\sigma_i^2" /> を示す。<InlineMath math="C=A-B" /> とし、<InlineMath math="C^TC" /> の固有値を <InlineMath math="\tau_1^2\geq\dots\geq\tau_n^2\geq 0" />、対応する正規直交な固有ベクトルを <InlineMath math="\boldsymbol{w}_1,\dots,\boldsymbol{w}_n" /> とする。Proposition 14.3-1 により <InlineMath math="\displaystyle \|C\|_F^2=\sum_i\tau_i^2" /> である。次の主張を示す：<InlineMath math="1\leq i\leq n-k" /> に対して <InlineMath math="\tau_i\geq\sigma_{k+i}" /> である。</p>
                <p className="mt-2"><InlineMath math="S=\mathrm{span}\{\boldsymbol{v}_1,\dots,\boldsymbol{v}_{k+i}\}" />（次元 <InlineMath math="k+i" />）とすると、<InlineMath math="\displaystyle \boldsymbol{x}=\sum_{j\leq k+i}c_j\boldsymbol{v}_j\in S" /> に対して <InlineMath math="\displaystyle \|A\boldsymbol{x}\|^2=\sum_j\sigma_j^2c_j^2\geq\sigma_{k+i}^2\|\boldsymbol{x}\|^2" /> である。一方、<InlineMath math="\mathrm{rank}\,B\leq k" /> より <InlineMath math="\dim\ker B\geq n-k" /> であるから、次元定理（Theorem 1.5-1）により <InlineMath math="T=S\cap\ker B" /> の次元は <InlineMath math="(k+i)+(n-k)-n=i" /> 以上である。<InlineMath math="\boldsymbol{x}\in T" /> では <InlineMath math="C\boldsymbol{x}=A\boldsymbol{x}" /> であるから <InlineMath math="\|C\boldsymbol{x}\|^2\geq\sigma_{k+i}^2\|\boldsymbol{x}\|^2" /> が成り立つ。さらに <InlineMath math="W'=\mathrm{span}\{\boldsymbol{w}_i,\dots,\boldsymbol{w}_n\}" />（次元 <InlineMath math="n-i+1" />）とすると、<InlineMath math="\dim(T\cap W')\geq i+(n-i+1)-n=1" /> であるから、<InlineMath math="T\cap W'" /> に非零ベクトル <InlineMath math="\boldsymbol{x}" /> が存在する。<InlineMath math="\boldsymbol{x}\in W'" /> では <InlineMath math="\|C\boldsymbol{x}\|^2=\boldsymbol{x}^TC^TC\boldsymbol{x}\leq\tau_i^2\|\boldsymbol{x}\|^2" /> であるから、<InlineMath math="\sigma_{k+i}^2\|\boldsymbol{x}\|^2\leq\|C\boldsymbol{x}\|^2\leq\tau_i^2\|\boldsymbol{x}\|^2" /> となり、<InlineMath math="\tau_i\geq\sigma_{k+i}" /> を得る。</p>
                <p className="mt-2">したがって</p>
                <BlockMath math="\begin{aligned} \|A-B\|_F^2 &= \sum_{i=1}^n\tau_i^2 \geq \sum_{i=1}^{n-k}\sigma_{k+i}^2 \\ &= \sum_{j=k+1}^n\sigma_j^2 = \sum_{j=k+1}^r\sigma_j^2 \end{aligned}" />
                <p className="mt-2">である。<InlineMath math="A_k" /> はこの下限を達成するので、最小値であり、最小化する行列の一つである。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <p className="leading-relaxed">
                階数1近似を、具体的に計算してみましょう。
            </p>


            <ContentBox type="example" title="Example 14.3-3 （階数1近似）">
                <p>Example 14.2-2 の <InlineMath math="A=\begin{pmatrix}3&0\\4&5\end{pmatrix}" /> の階数1近似は、<InlineMath math="\sigma_1=3\sqrt{5}" />、<InlineMath math="\boldsymbol{u}_1=(1,3)^T/\sqrt{10}" />、<InlineMath math="\boldsymbol{v}_1=(1,1)^T/\sqrt{2}" /> より</p>
                <BlockMath math="A_1=\sigma_1\boldsymbol{u}_1\boldsymbol{v}_1^T=\frac{3\sqrt{5}}{\sqrt{20}}\begin{pmatrix}1&1\\3&3\end{pmatrix}=\frac{3}{2}\begin{pmatrix}1&1\\3&3\end{pmatrix}" />
                <p className="mt-2">である。このとき <InlineMath math="A-A_1=\begin{pmatrix}3/2&-3/2\\-1/2&1/2\end{pmatrix}" /> であり、<InlineMath math="\|A-A_1\|_F^2=\dfrac{9}{4}+\dfrac{9}{4}+\dfrac{1}{4}+\dfrac{1}{4}=5=\sigma_2^2" /> と Theorem 14.3-1 の誤差に一致する。</p>
            </ContentBox>

            <p>
                この定理は、行列を少ない情報で近似するとき、SVD の上位項だけを残すのが最良であることを保証します。
            </p>

            <ContentBox type="remark" title="特異値分解の級数展開形">
                <p className="leading-relaxed">
                    定理中に出てきた行列の和の形
                </p>
                <BlockMath math="A = \sum_{i=1}^r \sigma_i \bm{u}_i \bm{v}_i^T" />
                <p className="leading-relaxed">
                    を考えると、<InlineMath math="\bm{u}_i \bm{v}_i^T" /> は「縦ベクトル <InlineMath math="\times" /> 横ベクトル」という形をしており、これは階数が <InlineMath math="1" /> の行列（ランク1行列）です。
                    つまり、<strong>「任意の階数 <InlineMath math="r" /> の行列は、<InlineMath math="r" /> 個のランク1行列の重み付き和として表せる」</strong>ことになり、その重みが「特異値 <InlineMath math="\sigma_i" />」です。
                    特異値が大きいものほど、元の行列に対する「情報の寄与度」が大きいため、上位 <InlineMath math="k" /> 個を残すことで最も効率的に情報を圧縮（近似）できる、というのがエッカート＝ヤングの定理の直感的な意味です。
                </p>
            </ContentBox>



            <p className="leading-relaxed">
                この節で扱った「低ランク近似とエッカート＝ヤングの定理」の内容を、次にまとめます。続く §14.4 では「ムーア＝ペンローズ擬逆行列」（擬逆行列は「ぎぎゃくぎょうれつ」と読みます）に進みます。
            </p>

            {/* まとめ */}
            <ContentBox type="note" title="§14.3 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>エッカート＝ヤングの定理により、ランク <InlineMath math="k" /> 以下の行列で <InlineMath math="A" /> を最良に近似するものは、SVDの上位 <InlineMath math="k" /> 項を取った <InlineMath math="\displaystyle A_k = \sum_{i=1}^k \sigma_i \bm{u}_i \bm{v}_i^T" /> である。</li>
                    <li>フロベニウスノルム <InlineMath math="\|A\|_F" /> は行列成分の二乗和の平方根であり、特異値の二乗和の平方根とも一致する。</li>
                    <li>任意の行列はランク1行列の重み付き和として表され、特異値が大きいほど情報の寄与度が大きい。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
