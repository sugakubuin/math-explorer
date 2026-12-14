import { BlockMath, InlineMath } from 'react-katex';
import 'katex/dist/katex.min.css';
import ContentBox from '../../../components/content/ContentBox';

export default function TowardAbelianVarieties() {
    return (
        <section className="prose prose-slate dark:prose-invert max-w-none text-slate-800 dark:text-slate-200">
            <p className="leading-relaxed">楕円関数の理論は、種数 <InlineMath math="1" /> の曲線の理論でした。種数が大きい曲線では、<InlineMath math="g" /> 個の複素変数をもつ周期関数が現れます。本節では、その枠組みを概観します。</p>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">超楕円曲線の積分では、3次式や4次式より高い次数の多項式の平方根が現れます。このとき、積分の逆関数は1変数の関数としてはうまく定まりません。複数の積分をまとめて考え、多変数の周期関数を使う必要があります。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">高次元の複素トーラス</h2>

            <ContentBox type="definition" title="Definition 8.5-1 (複素トーラスとアーベル多様体)">
                <p><InlineMath math="\mathbb{C}^g" /> の階数 <InlineMath math="2g" /> の離散部分群 <InlineMath math="\Lambda" /> による商 <InlineMath math="\mathbb{C}^g/\Lambda" /> を <InlineMath math="g" /> 次元の<b>複素トーラス</b>という。射影空間に正則に埋め込める複素トーラスを<b>アーベル多様体（abelian variety）</b>といい、その上の有理型関数を<b>アーベル関数</b>という。</p>
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-1 (楕円曲線の積)">
                <p><InlineMath math="g = 1" /> の複素トーラスは、Theorem 5.2-1 により射影平面の3次曲線として埋め込めるので、すべてアーベル多様体である。2つの楕円曲線の直積も、2次元のアーベル多様体である。</p>
            </ContentBox>
            <p className="leading-relaxed">次元が <InlineMath math="2" /> 以上になると、事情が変わります。一般の格子では、定数でない有理型関数がほとんど存在しません。どの格子がよいかを述べるために、次の記号を使います。</p>

            <ContentBox type="definition" title="Definition 8.5-2 (ジーゲル上半空間とリーマンテータ関数)">
                <p>対称で虚部が正定値の <InlineMath math="g" /> 次複素行列 <InlineMath math="\Omega" /> の全体を<b>ジーゲル上半空間</b>という。<InlineMath math="z \in \mathbb{C}^g" /> に対し、次の関数を<b>リーマンのテータ関数</b>という。</p>
                <BlockMath math="\theta(z, \Omega) = \sum_{n \in \mathbb{Z}^g} \exp\bigl(\pi i\,{}^tn\Omega n + 2\pi i\,{}^tnz\bigr)" />
            </ContentBox>

            <ContentBox type="example" title="Example 8.5-2 (1次元と対角行列)">
                <p><InlineMath math="g = 1" /> では <InlineMath math="\Omega = \tau" /> で、<InlineMath math="\theta" /> は <InlineMath math="\theta_3(z, \tau)" /> である。<InlineMath math="\Omega" /> が対角行列なら、<InlineMath math="\theta" /> は <InlineMath math="\theta_3(z_j, \Omega_{jj})" /> の積になる。</p>
            </ContentBox>
            <p className="leading-relaxed">条件の虚部が正定値であることは、1次元の場合の <InlineMath math="\mathrm{Im}\,\tau > 0" /> の拡張です。この条件があるので、級数の項は急速に小さくなり、整関数が定まります。</p>

            <p className="leading-relaxed">この級数の基本性質は、1変数の場合とよく似ています。</p>

            <ContentBox type="proposition" title="Proposition 8.5-1 (収束と準周期性)">
                <p>級数は広義一様収束して整関数を定め、<InlineMath math="m \in \mathbb{Z}^g" /> に対して次を満たす。</p>
                <BlockMath math="\begin{aligned} &\theta(z + m, \Omega) = \theta(z, \Omega) \\ &\theta(z + \Omega m, \Omega) \\ &= e^{-\pi i\,{}^tm\Omega m - 2\pi i\,{}^tmz}\,\theta(z, \Omega) \end{aligned}" />
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>虚部の正定値性より <InlineMath math="{}^tn\,\mathrm{Im}\,\Omega\,n \ge c|n|^2" />（<InlineMath math="c > 0" />）なので、一般項は <InlineMath math="e^{-\pi c|n|^2 + 2\pi|n|M}" /> 以下で、広義一様収束する。第1式は項ごとに明らかである。第2式は和の添字 <InlineMath math="n" /> を <InlineMath math="n - m" /> にずらし、<InlineMath math="\Omega" /> の対称性を使って指数を平方完成する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">テータ関数の比を適切に作ると周期関数になり、射影空間への埋め込みが得られます。</p>

            <ContentBox type="theorem" title="Theorem 8.5-1 (リーマンの条件)">
                <p><InlineMath math="\Omega" /> がジーゲル上半空間に属するとき、<InlineMath math="\mathbb{C}^g/(\mathbb{Z}^g + \Omega\mathbb{Z}^g)" /> はアーベル多様体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。Proposition 8.5-1 と同じ型の準周期性をもち、因子を3乗にしたテータ関数の空間は、次元 <InlineMath math="3^g" /> である。その基底 <InlineMath math="f_1, \ldots, f_N" /> は同じ因子で変化するので、<InlineMath math="z \mapsto [f_1(z) : \cdots : f_N(z)]" /> はトーラス上で定まる。レフシェッツの定理は、因子が3乗以上ならこの写像が埋め込みであることを示す。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>

            <hr className="my-8 border-slate-200 dark:border-slate-700" />

            <p className="leading-relaxed">このように、すべての複素トーラスが代数的な図形になるわけではありません。次元が <InlineMath math="1" /> の場合には常に曲線として実現できたことは、特別な事情だったのです。</p>

            <h2 className="text-2xl font-bold mt-8 mb-6">曲線のヤコビ多様体</h2>
            <p className="leading-relaxed">アーベル多様体の最も重要な例は、代数曲線から作られます。</p>

            <ContentBox type="theorem" title="Theorem 8.5-2 (ヤコビ多様体はアーベル多様体)">
                <p>種数 <InlineMath math="g \ge 1" /> のコンパクトリーマン面のヤコビ多様体は、アーベル多様体である。</p>
            </ContentBox>

            <ContentBox type="proof" title="Proof">
                <p>概略を述べる。標準的な閉曲線の基底 <InlineMath math="a_j, b_j" /> をとり、正則1形式の基底を <InlineMath math="\displaystyle \int_{a_k}\omega_j = \delta_{jk}" /> と規格化する。<InlineMath math="\displaystyle \Omega_{jk} = \int_{b_k}\omega_j" /> とおくと、曲面を切り開いた多角形上の積分（リーマンの双線形関係式）から、<InlineMath math="\Omega" /> は対称で虚部が正定値である。ヤコビ多様体は <InlineMath math="\mathbb{C}^g/(\mathbb{Z}^g + \Omega\mathbb{Z}^g)" /> なので、Theorem 8.5-1 を適用する。</p>
                <div className="text-right text-slate-500 dark:text-slate-400">
                    <InlineMath math="\square" />
                </div>
            </ContentBox>
            <p className="leading-relaxed">超楕円曲線の場合を見てみます。</p>

            <ContentBox type="example" title="Example 8.5-3 (超楕円積分)">
                <p><InlineMath math="y^2 = x^5 - 1" /> は種数 <InlineMath math="2" /> で、正則形式は <InlineMath math="dx/y, x\,dx/y" /> である。1つの積分の逆関数は一価にならないが、2点の積分の和を2つ並べた写像は反転でき（4-2 複素解析II の Theorem 9.6-3）、2変数のアーベル関数が得られる。</p>
            </ContentBox>
            <p className="leading-relaxed">曲線の上の点の組とヤコビ多様体の点を対応させる問題は、ヤコビの逆問題と呼ばれます。第1章で楕円積分の逆関数を考えたことの、高い種数への拡張にあたります。</p>

            <p className="leading-relaxed">ここで、関連する話題を補足します。</p>

            <ContentBox type="remark" title="楕円関数論の先へ">
                <p>本トピックで学んだ、周期、テータ関数、加法定理、モジュラー群は、すべて高次元に拡張されます。モジュラー群は <InlineMath math="\mathrm{Sp}_{2g}(\mathbb{Z})" /> に、<InlineMath math="j" /> 不変量はアーベル多様体のモジュライ空間の座標になります。すべての周期行列が曲線から来るわけではなく、それを特徴づける問題はショットキー問題と呼ばれます。</p>
            </ContentBox>
            <p className="leading-relaxed">最後に、本節の要点をまとめます。</p>

            <ContentBox type="note" title="§8.5 のまとめ">
                <ul className="list-disc list-inside space-y-1">
                    <li>射影空間に埋め込める複素トーラスをアーベル多様体という（Definition 8.5-1）。</li>
                    <li>リーマンのテータ関数は多変数の準周期関数である（Definition 8.5-2、Proposition 8.5-1）。</li>
                    <li>周期行列がジーゲル上半空間にあればアーベル多様体で、ヤコビ多様体はその例である（Theorem 8.5-1、Theorem 8.5-2）。</li>
                </ul>
            </ContentBox>
        </section>
    );
}
